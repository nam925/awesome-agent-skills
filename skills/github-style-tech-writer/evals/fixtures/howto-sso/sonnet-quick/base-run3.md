# Setting up single sign-on (SSO) for your organization

Configure SAML single sign-on so your members can sign in to Acme Portal through your identity provider (IdP).

## About SSO

With SSO, members sign in once through your IdP and can access Acme Portal without a separate login. This simplifies access for your team and lets you manage authentication in one place.

## Prerequisites

- You must be an organization owner. Only owners can configure SSO.
- You need admin access to your IdP, such as Okta or Azure AD.
- Members must already exist in Acme Portal. See [Troubleshooting](#troubleshooting).

## Configuring SSO

1. Go to the admin console at https://portal.acme.example/admin.
1. Click **Security**.
1. Under **Authentication**, find **Single Sign-On**, then click **Configure SAML**.
1. Copy the following values into your IdP's SAML application settings:

   | Field | Value |
   | --- | --- |
   | Entity ID | `urn:acme:portal` |
   | ACS URL | `https://portal.acme.example/saml/acs` |

1. In your IdP, copy the metadata URL. It looks similar to `https://YOUR-IDP/app/metadata.xml`.
1. In Acme Portal, paste the URL into the **IdP Metadata URL** field.
1. Click **Test connection**. A green check mark (✅) indicates the connection succeeded. If the test fails, see [Troubleshooting](#troubleshooting).
1. Optionally, to require members to sign in with SSO, turn on **Enforce SSO**.

   > [!WARNING]
   > When you enable enforcement, all members except owners are signed out immediately. They must sign in again through your IdP.

1. Click **Save**.

## Configuring the session length

By default, SSO sessions end after 30 minutes of inactivity. To change this:

1. In the admin console, click **Security**, then click **Sessions**.
1. Set the inactivity timeout to a value from 15 to 720 minutes.

## Troubleshooting

### "SAML response signature invalid"

This error usually means the certificate in your IdP was rotated. Download the updated metadata from your IdP, then paste the new metadata URL into the **IdP Metadata URL** field.

Acme Portal certificates are valid for 3 years.

### "User not provisioned"

The user's email address doesn't exist in Acme Portal yet. Invite the user first:

1. In the admin console, click **People**.
1. Click **Invite**, then follow the prompts.

## Getting help

If you still have problems, contact support at support@acme.example.
