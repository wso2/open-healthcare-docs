---
title: Architecture
sidebar_position: 1
---

# Architecture

Choreo Open Healthcare Accelerator is a reference architecture for connecting healthcare applications, AI agents, data and partner ecosystems on the Choreo platform. It puts one secure, standards-based layer between the apps that patients, practitioners and management use, and the systems of record that hold clinical and administrative data. It is built with [Ballerina](https://ballerina.io/) and supports providers, payers, health information exchanges and digital health platforms.

![Healthcare interoperability reference architecture](/assets/img/architecture/healthcare-reference-architecture.svg)

## How to read the diagram

The diagram colors each building block by where it comes from:

| Color | Meaning |
|---|---|
| **Choreo platform** (dark) | Platform capabilities you get with Choreo: identity and access management, integration and API management. |
| **Choreo accelerators** (blue) | Prebuilt healthcare building blocks: FHIR APIs, MCP servers, connectors, transformers and security. You use them as they are or extend them. |
| **Custom** (white) | What you build for your organization on top of the platform and accelerators: AI agents, business APIs, connectors, message structures and data mappings. |

## Consumer apps

On the left are the people the platform serves, **patients**, **practitioners** and **management**, and the apps they use:

- Contact center
- Appointment booking and emergency care apps
- Patient portals
- Population health analytics

These apps don't connect to systems of record directly. They go through the AI agents, MCP servers and APIs in the core platform, so every request is authenticated, authorized and audited the same way.

## Core platform

The core platform is organized in five columns, on top of the Choreo platform layer.

### AI agents

Agents that do healthcare work on behalf of users, such as **appointment scheduling**, **patient support** and **population health**, plus any **custom AI agents** you build. Agents reach data only through the governed MCP servers and APIs next to them, never directly through the systems of record.

See [AI agents](../ai-agents/overview.md) and [Build a healthcare agent](../ai-agents/build-a-healthcare-agent.md).

### MCPs

Model Context Protocol (MCP) servers give AI agents and assistants governed tools over your data:

- **FHIR MCP**: exposes any FHIR API over MCP. See [FHIR MCP Server](../fhir/guides/fhir-mcp-server.md).
- **REST API MCP**: exposes any API with an OpenAPI definition over MCP.
- **MCP auth**: precise access controls, with the same authorization rules as your APIs.
- **Agent identity management**: gives every agent its own identity, so you can scope, audit and revoke its access. See [Govern AI agents](../ai-agents/govern-agents.md).

### APIs

Standards-based APIs for apps, partners and agents:

- **FHIR APIs**: FHIR resources with audit, terminology and validation. See [Expose FHIR APIs](../fhir/guides/expose-fhir-apis.md), [Terminology](../fhir/terminology/overview.md) and [Auditing](../secure-health-apis/guides/auditing.md).
- **Master patient index**: matches patient identities across systems.
- **Consent management**: records patient consent and enforces it on every request. See [Consent management](../consent-management/overview.md).
- **OpenID Connect and OAuth 2.0 based security**, including SMART on FHIR. See [SMART on FHIR](../secure-health-apis/guides/smart-on-fhir-overview.md).
- **Business APIs**: your own APIs for organization-specific operations.

### Integrations

Custom integration logic that connects the APIs to your systems:

- **Custom connectors** to any REST or FHIR API.
- **Custom message structures** in JSON, XML, CSV or text.
- **Custom data mappings**, built with visual tools or mapped automatically with AI. See [Data mappers](../concepts/data-mappers.md).

### Healthcare accelerators

Prebuilt building blocks that do the healthcare-specific heavy lifting:

- **Connectors** for FHIR servers and EMRs, including Epic, Oracle Health (Cerner) and athenahealth. See [EMR connectivity](../emr-connectivity/guides/emr-systems-overview.md).
- **Messaging** in FHIR, HL7, X12 and C-CDA. See [HL7](../hl7/guides/overview.md) and [C-CDA](../ccda/guides/overview.md).
- **Security** with OAuth 2.0, basic authentication and mTLS.
- **Transformers** from HL7 v2, C-CDA and X12 to FHIR. See [HL7 v2 to FHIR](../data-transformation/guides/hl7v2-fhir.md) and [C-CDA to FHIR](../data-transformation/guides/ccda-to-fhir.md).

For ready-to-deploy services built from these accelerators, see [Prebuilt services](../prebuilt-services/overview.md).

### Choreo platform layer

Underneath all five columns, the Choreo platform provides **identity and access management** (with an optional customer data service add-on), **integration** and **API management**. Every agent, MCP server, API and integration runs on this layer, so identity, access control, traffic management and observability work the same way across all of them.

## Systems of record

On the right are the systems that hold clinical and administrative data. The platform connects to them in both directions:

- EMR and EHR systems, such as Oracle Health (Cerner), Epic, athenahealth and other FHIR servers
- Laboratory information systems (LIS)
- Radiology information systems (RIS)
- Pharmacy management systems
- Billing and financial management systems

## AI, development tools and digitalization

Below the core platform are the capabilities that help you build on it:

- **AI**: the models and AI services that agents and AI-assisted data mappings use.
- **Development tools**:
  - **FHIR package generation tool**: generates Ballerina packages from FHIR implementation guides.
  - **FHIR API template generation**: generates FHIR API service templates. See [FHIR resource API template](../fhir/guides/fhir-resource-api-template.md).
  - **CDS template generation**: generates clinical decision support service templates.
  - **Healthcare Copilot**: AI assistance for building healthcare integrations.
- **Digitalization**: moving manual and paper-based healthcare processes onto the platform.

## Data flow

1. Healthcare accelerators and integrations read data from systems of record and normalize it to FHIR.
2. APIs and MCP servers expose that data to consumer apps and AI agents, with authentication, consent and audit applied to every call.
3. Requests from apps and agents are validated, authorized, audited and routed back to the systems of record, with full traceability.

Because every consumer, human or AI, goes through the same governed layer, you add new apps and agents without new point-to-point connections or new security models.

## Related topics

- [Introduction](../get-started/introduction.md)
- [AI agents](../ai-agents/overview.md)
- [Prebuilt services](../prebuilt-services/overview.md)
