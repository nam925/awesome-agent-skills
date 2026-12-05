# Setting up single sign-on for your organization

Single sign-on (SSO) lets people sign in once and access everything. You can set up SAML SSO for your Acme Portal organization with your existing identity provider (IdP).

Only organization owners can configure SSO. If you are not an owner, ask one.

## Setting up SAML single sign-on

1. Go to the admin console at https://portal.acme.example/admin.
1. Click the **Security** tab.
1. In the "Authentication" section, find Single Sign-On, and click **Configure SAML**. The form includes the fields **Entity ID**, **ACS URL** and **IdP Metadata URL**.
1. In your IdP (Okta, Azure AD, etc.), enter these values:

   * ACS URL: `https://portal.acme.example/saml/acs`
   * Entity ID: `urn:acme:portal`

   The ACS URL is always `https://portal.acme.example/saml/acs`.
1. In the **IdP Metadata URL** field, paste the metadata URL from your IdP. It looks similar to `https://YOUR-IDP/app/metadata.xml`.
1. Click **Test connection**. If the test succeeds, a green tick ✅ appears. If it fails, see [Troubleshooting SSO errors](#troubleshooting-sso-errors) or contact support at support@acme.example.
1. After the test passes, toggle **Enforce SSO** on.

   > [!WARNING]
   > When you turn on enforcement, all members except owners are signed out immediately. They must sign in again through the IdP.

1. Click **Save**.

## Changing the session length for SSO users

By default, a session for SSO users ends after 30 minutes of inactivity. To change the length, go to **Security** > **Sessions**. You can set any value from 15 to 720 minutes.

## Troubleshooting SSO errors

### SAML response signature invalid

This error most likely means the certificate in your IdP was rotated. Download the metadata again and paste the URL into **IdP Metadata URL** again. Certificates for Acme Portal are valid for 3 years.

### User not provisioned

This error means the person's email does not exist in Acme Portal yet. Invite them first under **People** > **Invite**.
