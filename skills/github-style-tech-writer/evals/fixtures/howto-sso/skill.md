# Configuring single sign-on (SSO) for your organisation in Acme Portal

You can configure SAML single sign-on (SSO) for your Acme Portal organisation so that people sign in once with your existing identity provider (IdP) and access everything.

Only Organisation Owners can configure SSO. If you are not an Organisation Owner, ask one to configure SSO.

## Configuring SAML SSO

> [!WARNING]
> When you turn on **Enforce SSO**, all members except Owners are signed out immediately and must sign in again through your IdP.

1. Go to the admin console at https://portal.acme.example/admin.
1. Click the **Security** tab.
1. In the "Authentication" section, under "Single Sign-On", click **Configure SAML**. A form opens with fields including **Entity ID**, **ACS URL** and **IdP Metadata URL**.
1. In your IdP, such as Okta or Azure AD, add the Entity ID and the ACS URL from the form. The values are always:
   * Entity ID: `urn:acme:portal`
   * ACS URL: `https://portal.acme.example/saml/acs`
1. In the **IdP Metadata URL** field, paste the metadata URL from your IdP. The URL looks similar to `https://YOUR-IDP/app/metadata.xml`.
1. Click **Test connection**. If the connection works, a green tick appears. If it does not, see [Troubleshooting](#troubleshooting), later in this article, or contact support at support@acme.example.
1. After the test passes, turn on **Enforce SSO**.
1. Click **Save**.

## Changing the session length

By default, sessions for people who sign in with SSO end after 30 minutes of inactivity.

1. Go to **Security** > **Sessions**.
1. Set the session length to a value from 15 to 720 minutes.

## Troubleshooting

### Error: "SAML response signature invalid"

This error most likely means that the certificate in your IdP has been rotated. Re-download the metadata from your IdP, then paste the URL in the **IdP Metadata URL** field again. Certificates for Acme Portal are valid for 3 years.

### Error: "User not provisioned"

This error means that the person's email does not exist in Acme Portal yet. Invite the person first under **People** > **Invite**.
