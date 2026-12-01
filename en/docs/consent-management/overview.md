---
title: Consent Management
sidebar_position: 1
description: Manage patient consent as FHIR Consent resources in WSO2 Identity Server, and enforce it on every FHIR request from apps, partners, and AI agents.
---

# Consent Management

Patients decide who may see their health data, which parts of it, and for what purpose. Consent management turns those decisions into something every API can check: a patient's consent is recorded once, as a standard FHIR `Consent` resource, and enforced on every request for their data, whether it comes from a patient app, a partner, or an AI agent.

Choreo Open Healthcare Accelerator stores consents in **WSO2 Identity Server**, through its Consent Management API v2. The identity server that authenticates patients and issues SMART on FHIR tokens also holds what each patient agreed to share, and with whom. This guide shows how to model FHIR consent in WSO2 Identity Server and enforce it, with a complete, runnable scenario.

## How it works

![Consent enforcement architecture: the patient's FHIR Consent is stored in WSO2 Identity Server through the FHIR Consent API, and every app request passes through the API gateway and consent enforcement before it reaches the FHIR server](../assets/img/consent/consent-enforcement-architecture.svg)

| Component | Role |
|---|---|
| **WSO2 Identity Server** | Stores consents through the Consent Management API v2, and reports each consent's current state: active, revoked, or expired. |
| **Consent service** | A WSO2 Integrator (Ballerina) service with two parts. The **FHIR Consent API** translates FHIR `Consent` resources to and from WSO2 Identity Server consents. The **consent enforcement** layer checks consent before every FHIR read or search. |
| **FHIR server** | Holds the clinical data, for example the [WSO2 FHIR Server](https://wso2.github.io/fhir-server/docs/). Apps never call it directly. |
| **API gateway** | Validates the app's [SMART on FHIR](../secure-health-apis/guides/smart-on-fhir-overview.md) access token and passes the app and the patient in context to the consent service. |

## Model FHIR consent in WSO2 Identity Server

The Consent Management API v2 has three building blocks: **elements** (what is shared), **purposes** (why it's shared, as a versioned group of elements), and **consents** (a person's agreement to purposes, for a service). They map directly onto FHIR:

| WSO2 Identity Server | FHIR | In the sample |
|---|---|---|
| Element | A FHIR resource type, from `provision.class` | `Patient`, `Observation`, `Condition`, `MedicationStatement`, and others |
| Purpose | A purpose of use, from `provision.purpose` ([v3 ActReason](https://terminology.hl7.org/CodeSystem-v3-ActReason.html)) | `PATRQT` (sharing requested by the patient) and `TREAT` (treatment), of type `FHIR purpose of use` |
| Mandatory element | A resource type every consent must include | `Patient`, so the app can identify whose data it reads |
| Consent | A FHIR `Consent` resource | One per patient and app |
| `subjectId` | `Consent.patient`. The patient's FHIR id is their username in WSO2 Identity Server. | `pa-1001` |
| `serviceId` | `provision.actor`, the app's OAuth client ID | `wellness-app` |
| Consented elements | The resource types in `provision.class`, minus any in a nested `deny` provision | `Patient`, `Observation`, `MedicationStatement` |
| Properties | The patient reference, the app's display name, and the explicitly denied resource types, so the FHIR `Consent` reads back as written | `deniedResourceTypes: Condition` |
| `expiryTime` | `provision.period.end` | The end of next year |

A consent lists only the elements the patient agreed to. A resource type that isn't in the consent isn't shared.

Consent state maps to FHIR `Consent.status`:

| WSO2 Identity Server state | FHIR `Consent.status` |
|---|---|
| `ACTIVE` | `active` |
| `PENDING` | `proposed` |
| `REJECTED` | `rejected` |
| `REVOKED`, `EXPIRED` | `inactive` |

A patient's consent, as a FHIR `Consent` resource:

```json
{
  "resourceType": "Consent",
  "status": "active",
  "scope": {"coding": [{"system": "http://terminology.hl7.org/CodeSystem/consentscope", "code": "patient-privacy"}]},
  "category": [{"coding": [{"system": "http://loinc.org", "code": "59284-0", "display": "Patient Consent"}]}],
  "patient": {"reference": "Patient/pa-1001"},
  "policyRule": {"coding": [{"system": "http://terminology.hl7.org/CodeSystem/v3-ActCode", "code": "OPTIN"}]},
  "provision": {
    "type": "permit",
    "period": {"end": "2027-12-31"},
    "actor": [{
      "role": {"coding": [{"system": "http://terminology.hl7.org/CodeSystem/v3-ParticipationType", "code": "IRCP"}]},
      "reference": {
        "identifier": {"system": "urn:ietf:params:oauth:client-id", "value": "wellness-app"},
        "display": "Wellness App"
      }
    }],
    "purpose": [{"system": "http://terminology.hl7.org/CodeSystem/v3-ActReason", "code": "PATRQT"}],
    "class": [
      {"system": "http://hl7.org/fhir/resource-types", "code": "Patient"},
      {"system": "http://hl7.org/fhir/resource-types", "code": "Observation"},
      {"system": "http://hl7.org/fhir/resource-types", "code": "MedicationStatement"}
    ],
    "provision": [{"type": "deny", "class": [{"system": "http://hl7.org/fhir/resource-types", "code": "Condition"}]}]
  }
}
```

It says: patient `pa-1001` lets **Wellness App** read their demographics, observations, and medications, but not their conditions, for sharing they requested, until the end of 2027. In WSO2 Identity Server, it becomes a consent with the subject `pa-1001`, the service `wellness-app`, and the purpose `PATRQT` with three elements.

## How consent is enforced

For every FHIR read or search, the consent service:

1. **Identifies the app and the patient** from the SMART on FHIR launch context. Without them, it returns `401`.
2. **Finds the patient's active consents for the app** in WSO2 Identity Server, by subject, service, and state.
3. **Checks each consent's current state** with WSO2 Identity Server, which reports `EXPIRED` once the consent's expiry time has passed.
4. **Checks the resource type.** The request is permitted only if an active consent includes the requested resource type, for the requested purpose of use if the app names one.
5. **Limits the request to the patient's compartment.** Searches are restricted to the patient in context, whatever the app asked for, and a read of another patient's resource is refused.
6. **Forwards the request** to the FHIR server, or returns `403` with an `OperationOutcome` that says why.

Every decision is logged with the app, the patient, the resource type, and the consent that permitted it.

:::note
WSO2 Identity Server holds the consent and its state. The decision for a specific request, such as "may this app read Condition?", is made by the consent enforcement layer from the consent's elements. That keeps the consent store independent of FHIR, and lets you change your enforcement rules without changing how consent is stored.
:::

## Try the scenario

The scenario uses the knee MRI patient from the [AI agents guides](../ai-agents/build-a-healthcare-agent.md), `pa-1001`. The patient shares part of their record with a wellness app, and you see the consent enforced on each request, and then revoked.

### Prerequisites

- [WSO2 Identity Server](https://wso2.com/identity-server/) 7.3.0, updated to a level that includes the Consent Management API v2. Use the WSO2 Update tool to update the product.
- [Docker](https://docs.docker.com/get-docker/) with Docker Compose, to run the WSO2 FHIR Server.
- [WSO2 Integrator](https://wso2.com/products/downloads/?product=wso2integrator), or Ballerina 2201.14.1 or later, to run the consent service.
- `curl` and Python 3, for the scenario script.

Download the sample: [fhir-consent-enforcement.zip](pathname:///assets/attachments/consent-management/fhir-consent-enforcement.zip).

| File | Purpose |
|---|---|
| `catalog.bal` | Creates the consent elements and purposes in WSO2 Identity Server at startup, or finds the existing ones. |
| `mapping.bal` | Translates FHIR `Consent` resources to and from WSO2 Identity Server consents. |
| `enforcement.bal` | Decides whether a request is permitted, and checks the patient compartment. |
| `service.bal` | The FHIR Consent API and the consent-enforcing FHIR API. |
| `consent_client.bal` | The client for the WSO2 Identity Server Consent Management API v2. |
| `Config.toml` | The WSO2 Identity Server, FHIR server, and port settings. |
| `scripts/run-scenario.sh` | Runs the scenario end to end. |
| `resources/pa-case.json` | The sample patient's record, as a FHIR transaction Bundle. |

### Step 1: Enable the Consent Management API v2

1. In `<IS_HOME>/repository/conf/deployment.toml`, enable the API:

   ```toml
   [consent_mgt]
   enable_v2_api = true
   ```

2. If your database was created before the update, apply the consent migration for your database type from `<IS_HOME>/dbscripts/migrations/consent/`, for example `h2-migration.txt` for the embedded H2 database. It adds the tables the API needs. Stop WSO2 Identity Server and back up the database first.

3. Start WSO2 Identity Server:

   ```bash
   <IS_HOME>/bin/wso2server.sh
   ```

4. Check the API. It should return an empty list:

   ```bash
   curl -k -u admin:admin https://localhost:9443/t/carbon.super/api/identity/consent-mgt/v2.0/elements
   # {"totalResults":0,"links":[],"Elements":[]}
   ```

:::caution
The examples use the default `admin` account and skip TLS verification for the self-signed development certificate. In production, call the API with an OAuth 2.0 token that has only the consent management scopes the service needs, and trust WSO2 Identity Server's certificate.
:::

### Step 2: Start the FHIR server and load the patient

Start the WSO2 FHIR Server:

```bash
curl -LO https://raw.githubusercontent.com/wso2/fhir-server/main/docker-compose.yml
docker compose up -d
```

Wait until it's ready:

```bash
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:9090/health/ready
# Expect: 200
```

Load the sample patient's record from the sample folder:

```bash
curl -s -X POST http://localhost:9090/fhir/r4 \
  -H 'Content-Type: application/fhir+json' \
  --data @fhir_consent_enforcement/resources/pa-case.json
```

### Step 3: Run the consent service

Check the settings in `Config.toml`:

```toml
servicePort = 9095

identityServerUrl = "https://localhost:9443"
tenantDomain = "carbon.super"
adminUsername = "admin"
adminPassword = "admin"
# Local development only: the default WSO2 Identity Server certificate is self-signed.
skipTlsVerification = true

fhirServerUrl = "http://localhost:9090/fhir/r4"
```

Open the `fhir_consent_enforcement` folder in WSO2 Integrator and click **Run**, or run `bal run` in the folder. At startup, the service creates the consent catalog in WSO2 Identity Server:

```text
level=INFO message="Consent elements ready" count=11
level=INFO message="Consent purpose ready" purpose="PATRQT" id="9c655994-..."
level=INFO message="Consent purpose ready" purpose="TREAT" id="ec00b040-..."
```

The elements and purposes are also visible through the Consent Management API, for example `GET /purposes`.

### Step 4: Run the scenario

```bash
cd fhir_consent_enforcement
./scripts/run-scenario.sh
```

```text
== 1. Patient pa-1001 consents to share demographics, observations and medications with Wellness App, but not conditions
HTTP 201  Consent/d0d2af9a-... status=active allows=['Patient', 'Observation', 'MedicationStatement'] denies=['Condition']

== 2. Wellness App reads the patient's observations (consented)
HTTP 200  Bundle with 1 entries

== 3. Wellness App reads the patient's demographics (consented)
HTTP 200  Patient/pa-1001

== 4. Wellness App reads the patient's conditions (denied by the patient)
HTTP 403  OperationOutcome: Patient/pa-1001 has not consented to share Condition with wellness-app

== 5. Research App reads the patient's observations (no consent)
HTTP 403  OperationOutcome: Patient/pa-1001 has no active consent for research-app

== 6. The patient lists their consents
HTTP 200  Bundle with 1 entries

== 7. The patient revokes the consent
HTTP 200  OperationOutcome: Consent/d0d2af9a-... is revoked

== 8. Wellness App reads the patient's observations again (consent revoked)
HTTP 403  OperationOutcome: Patient/pa-1001 has no active consent for wellness-app

== 9. The consent in WSO2 Identity Server
   state: REVOKED | subject: pa-1001 | service: wellness-app
   purposes: ['PATRQT'] | elements: ['MedicationStatement', 'Observation', 'Patient']
```

Step 6 lists every consent the patient has given, including revoked ones, so it shows more entries if you run the scenario again.

### Step 5: Call the APIs yourself

**Record a consent.** Send the FHIR `Consent` resource above:

```bash
curl -s -X POST http://localhost:9095/fhir/r4/Consent \
  -H 'Content-Type: application/fhir+json' \
  --data @consent.json
```

The response is the stored consent, with its `id` and `status`.

**See it in WSO2 Identity Server:**

```bash
curl -sk -u admin:admin \
  "https://localhost:9443/t/carbon.super/api/identity/consent-mgt/v2.0/consents/<consent id>"
```

The consent has the subject `pa-1001`, the service `wellness-app`, and the purpose `PATRQT` with the elements `Patient`, `Observation`, and `MedicationStatement`.

**Read data as the app.** The `X-Client-Id` and `X-Patient-Id` headers carry the SMART on FHIR launch context:

```bash
curl -s http://localhost:9095/fhir/r4/Observation \
  -H 'X-Client-Id: wellness-app' \
  -H 'X-Patient-Id: pa-1001'
```

A permitted response has an `X-Consent-Id` header, the consent that allowed it. A refused request returns `403`:

```json
{
  "resourceType": "OperationOutcome",
  "issue": [{
    "severity": "error",
    "code": "forbidden",
    "diagnostics": "Patient/pa-1001 has not consented to share Condition with wellness-app"
  }]
}
```

Add `X-Purpose-Of-Use: TREAT` to check consent for a specific purpose.

**List and revoke.** List a patient's consents, and revoke one:

```bash
curl -s "http://localhost:9095/fhir/r4/Consent?patient=Patient/pa-1001"
curl -s -X DELETE http://localhost:9095/fhir/r4/Consent/<consent id>
```

A revoked consent stays in WSO2 Identity Server in the `REVOKED` state, and reads back as a FHIR `Consent` with the status `inactive`.

## What the scenario shows

| Situation | Result |
|---|---|
| The app reads a resource type the patient included | `200`, with the data |
| The app reads a resource type the patient denied, or didn't include | `403` |
| An app with no consent reads the patient's data | `403` |
| The app reads after the patient revokes consent | `403` |
| The consent's period has ended | `403`. WSO2 Identity Server reports the consent as `EXPIRED`. |
| The app reads another patient's resource, or searches for another patient | `403`, or a search limited to the patient in context |
| The request has no launch context | `401` |
| The consent names a purpose of use or resource type that isn't in the catalog, or leaves out `Patient` | `400` |

## Take it to production

- **Set the launch context from the access token.** In the sample, apps send `X-Client-Id` and `X-Patient-Id` headers. In production, the API gateway sets them from the validated [SMART on FHIR](../secure-health-apis/guides/smart-on-fhir-overview.md) access token, and removes any the app sent, so an app can't claim another patient.
- **Collect consent with the patient.** Present the consent request to the patient, for example during the SMART on FHIR authorization flow in WSO2 Identity Server, and create the FHIR `Consent` from their choices.
- **Map patients to users.** The sample uses the patient's FHIR id as their WSO2 Identity Server username. In production, map each user to their FHIR `Patient`, for example with the `fhirUser` claim.
- **Call the Consent Management API with least privilege**, using an OAuth 2.0 token with only the consent management scopes the service needs, instead of the admin account.
- **Keep an audit trail.** Record each data access as a FHIR `AuditEvent`. See [Auditing](../secure-health-apis/guides/auditing.md).
- **Apply consent to AI agents too.** Route agent access, for example through the [FHIR MCP Server](../fhir/guides/fhir-mcp-server.md), through the same consent enforcement, so a patient's choice holds for agents as well as apps.

## Learn more

- The FHIR [Consent](https://hl7.org/fhir/R4/consent.html) resource.
- [SMART on FHIR](../secure-health-apis/guides/smart-on-fhir-overview.md) and [Auditing](../secure-health-apis/guides/auditing.md).
- The Consent Management API v2 specification, [consent-management-v2.yaml](https://github.com/wso2/identity-api-server/blob/master/components/org.wso2.carbon.identity.api.server.consent.management/org.wso2.carbon.identity.api.server.consent.management.v2/src/main/resources/consent-management-v2.yaml).
