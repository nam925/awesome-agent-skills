---
title: Configuring SAML single sign-on for your organization
shortTitle: Configure SAML SSO
intro: 'You can configure SAML single sign-on (SSO) so members of your Acme Portal organization sign in through your existing identity provider (IdP).'
---

## About SAML single sign-on

With SSO, your users sign in once to access everything. Acme Portal SSO integrates with your existing IdP, such as Okta or Azure AD.

## Prerequisites

You must be an organization owner. If you are not an owner, ask an owner to configure SSO.

## Configuring SAML single sign-on

1. Go to the admin console at `https://portal.acme.example/admin`.
1. Click the **Security** tab.
1. In the "Authentication" section, under "Single Sign-On," click **Configure SAML**.
1. In your IdP, enter the following values from the form:

   * **Entity ID**: `urn:acme:portal`
   * **ACS URL**: `https://portal.acme.example/saml/acs`

1. Copy the metadata URL from your IdP. The URL looks similar to `https://YOUR-IDP/app/metadata.xml`.
1. In the **IdP Metadata URL** field, paste the metadata URL.
1. Click **Test connection**. If the test succeeds, a green check mark appears. If the test fails, see [Troubleshooting](#troubleshooting) or contact support at `support@acme.example`.
1. After the test succeeds, toggle **Enforce SSO** on.

   > [!WARNING]
   > When you enforce SSO, all members except owners are signed out immediately and must sign in again through your IdP.

1. Click **Save**.

## Changing the session length

By default, sessions for SSO users end after 30 minutes of inactivity. To change the session length, go to **Security** > **Sessions**. You can set a value from 15 to 720 minutes.

## Troubleshooting

### "SAML response signature invalid"

The certificate in your IdP was most likely rotated. Download the metadata again, then paste the metadata URL into the **IdP Metadata URL** field again.

Certificates for Acme Portal are valid for 3 years.

### "User not provisioned"

The user's email address does not exist in Acme Portal yet. Invite the user under **People** > **Invite**.
