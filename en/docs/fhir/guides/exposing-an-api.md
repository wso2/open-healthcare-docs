---
sidebar_position: 6
title: "Prerequisites"
description: Choreo Open Healthcare Accelerator is a platform designed with API-driven interoperability, seamless and secure health data exchange capabilities.
---

## Overview

Choreo Open Healthcare Accelerator is a platform designed with API-driven interoperability, seamless and secure health data exchange capabilities.

API gateway created with Industry standards, provide readily available API Management capabilities inclusive of a broad spectrum of features that can be leveraged to spin up a fully functional FHIR server in a short period of time.

With Choreo Open Healthcare Accelerator you can easily,

- Develop a fully standardized FHIR server with pre-built FHIR API definitions.
    - 100+ OAS definition files are available in WSO2 FHIR API Hub.
    - Readily available across different Implementation guides.
    - Rapid development tools to support any Implementation.
- Expose existing FHIR APIs in a dedicated API marketplace (Developer Portal).
- Build custom integration flows to transform legacy data formats into FHIR resources, and expose them as FHIR APIs.
- Allow third-party developers to consume FHIR APIs through the Developer Portal.
- Using APIM as the API management layer to manage the FHIR API and to expose it to consumers.

Choreo Open Healthcare Accelerator consists of an API Management component that has been developed using WSO2 API Manager as the base product and installing Healthcare related modules using the Healthcare APIM accelerator distribution.

This section discusses the basic steps and the key concepts of FHIR APIs in the Choreo Open Healthcare Accelerator.

## Prerequisites

- Install and configure Choreo Open Healthcare Accelerator. (Refer: Quick start guide (QSG))
- Deployed Integration APIs. (Refer: Setting up Integration)
    - Note: This has to be an active endpoint which responds to a FHIR payload. Not necessary to be deployed with Choreo Open Healthcare Accelerator.

## Expose the integration as a FHIR API

Choreo Open Healthcare Accelerator allows you to expose an existing FHIR integration service as a managed FHIR REST API.

If you have already built your FHIR integration service, you can follow the steps given below to expose it as a managed API in a standard FHIR server.

1. Download the relevant API definition(OAS) from the WSO2 FHIR API Hub.

    ![Download API from FHIR API Hub](/assets/img/guides/exposing-an-api/download-api.png)

    ![Choreo Open Healthcare Accelerator Publisher Portal](/assets/img/guides/exposing-an-api/oh-publisher-portal.png)

1. Log in to WSO2 OH publisher portal and select [REST API](https://apim.docs.wso2.com/en/latest/design/create-api/create-rest-api/create-a-rest-api-from-an-openapi-definition/)
2. Create an API by clicking **Import Open API** and uploading the OAS file (both JSON and YAML formats are supported.)
3. Verify the basic information and enter the endpoint URL for the existing FHIR Integration API.
4. Click the **Create** button and configure the API.
    1. Select business plan so that API subscribers can subscribe.
    2. Configure a target gateway and [deploy an API](https://apim.docs.wso2.com/en/latest/deploy-and-publish/deploy-on-gateway/deploy-api/deploy-an-api/)
    3. Publish the API so that App developers can subscribe and consume the API from the Developer Portal.

## Explore the FHIR API

1. Sign in to Healthcare Developer Portal.

    ![Choreo Open Healthcare Accelerator Developer Portal](/assets/img/guides/exposing-an-api/oh-developer-portal.png)

1. Navigate to Applications tab and to create an application, click on **Add New Application** button
    1. An application is a logical representation of a physical application such as a mobile app, web app, device, etc. An API subscription is created, authenticated, and managed through an application. Find out more about applications in [Create an application](https://apim.docs.wso2.com/en/4.1.0/consume/manage-application/create-application).

        ![Add new application in Developer Portal](/assets/img/guides/exposing-an-api/add-new-application.png)

1. Subscribe to the respective API/s by clicking the **Subscriptions** Menu

    ![API subscription](/assets/img/guides/exposing-an-api/subscription.png)

1. Generate application keys by navigating to the **Production Keys** menu

    ![Production keys](/assets/img/guides/exposing-an-api/product-key.png)

1. Click on the **Tryout** menu and add the generated token to Invoke the API

    ![API try-out](/assets/img/guides/exposing-an-api/tryout.png)

    ![Invoke FHIR API](/assets/img/guides/exposing-an-api/get.png)

Refer [RESTful FHIR](https://docs.google.com/document/d/1aX9FBCzs36Z3rBe1ImhG83J2w1PjwFviAf1dIdE9zTs/edit#heading=h.o3o4782vln88) documentation for more details.
