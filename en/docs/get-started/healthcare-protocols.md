---
title: "Supported healthcare protocols"
description: The healthcare protocols Choreo Open Healthcare Accelerator supports, with links to the guides for each.
---

# Supported healthcare protocols

Choreo Open Healthcare Accelerator works with the healthcare protocols your systems already use. You can parse, validate and build messages in each protocol, map them to FHIR, and expose the result as secure FHIR APIs.

| Protocol | What it's used for | Start here |
|---|---|---|
| **FHIR R4** | Exchanging clinical and administrative data through REST APIs | [Working with FHIR](../fhir/guides/overview-of-fhir.md) |
| **HL7 v2** | Messages between systems inside a care organization, such as admissions, orders and results | [Working with HL7](../hl7/guides/overview.md) |
| **C-CDA** | Clinical documents for transitions of care, patient download and health information exchange | [Working with C-CDA](../ccda/guides/overview.md) |
| **DICOM** | Medical images and imaging metadata from modalities and PACS | [Working with DICOM](../dicom/guides/overview.md) |
| **SMART on FHIR** | Authorizing apps and users to access FHIR APIs | [SMART on FHIR](../secure-health-apis/guides/smart-on-fhir-overview.md) |

## FHIR

Build, parse and validate FHIR R4 resources, and expose your systems as FHIR APIs.

- [Populating FHIR resources](../fhir/guides/populating-fhir-resources.md), [parsing and serializing](../fhir/guides/parsing-and-serializing.md) and [building bundles](../fhir/guides/building-fhir-bundles.md)
- [Validation](../fhir/guides/validation.md) against profiles, terminology and custom rules
- [Terminology](../fhir/terminology/overview.md) for code systems such as SNOMED CT, LOINC and ICD-10-CM
- [Search](../fhir/search/overview.md) and [operations](../fhir/operations/overview.md) in the FHIR APIs you build
- [FHIR MCP Server](../fhir/guides/fhir-mcp-server.md) to give AI agents FHIR tools

## HL7 v2

Work with HL7 v2 messages, and send and receive them over the network.

- [Populating](../hl7/guides/populating-hl7-message.md), [parsing and serializing](../hl7/guides/parsing-and-serializing.md) and [validating](../hl7/guides/validation.md) messages
- [Custom HL7 messages](../hl7/guides/custom-hl7-message.md) for site-specific segments
- [Connect to HL7 servers over MLLP/TCP](../hl7/guides/connect-to-hl7-tcp-servers.md) or [file servers](../hl7/guides/connect-to-hl7-file-servers.md), or run your own [HL7 server listener](../hl7/guides/hl7-server-listener.md)
- [Map HL7 v2 messages to FHIR](../data-transformation/guides/hl7v2-fhir.md)

## C-CDA

Read clinical documents and turn them into FHIR.

- [Read C-CDA documents](../ccda/guides/reading-ccda-documents.md)
- [Map C-CDA to FHIR](../data-transformation/guides/ccda-to-fhir.md)
- [Ingest C-CDA documents into a FHIR server](../ccda/guides/ingest-ccda-to-fhir.md)

## DICOM

Read imaging metadata and make it available as FHIR.

- [Parse DICOM files](../dicom/guides/parsing-dicom-files.md)
- [Map DICOM to a FHIR ImagingStudy](../dicom/guides/dicom-to-fhir-imagingstudy.md)

## SMART on FHIR

Secure the FHIR APIs you expose so apps and users get only the data they're allowed to see.

- [SMART on FHIR overview](../secure-health-apis/guides/smart-on-fhir-overview.md)
- [Configure SMART on FHIR](../secure-health-apis/guides/configure-smart-on-fhir.md)
- [Consent management](../consent-management/overview.md) and [auditing](../secure-health-apis/guides/auditing.md)
