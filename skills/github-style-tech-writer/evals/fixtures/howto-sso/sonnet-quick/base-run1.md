# Configuring SAML single sign-on for your organization

Set up single sign-on (SSO) so that members of your organization sign in once through your identity provider (IdP) to access Acme Portal.

## Prerequisites

* You must be an organization owner. Only owners can configure SSO.
* You need access to your IdP, for example Okta or Azure AD.

## Configuring SAML SSO

1. Go to the admin console at https://portal.acme.example/admin.
1. Click **Security**.
1. Under "Authentication", next to "Single Sign-On", click **Configure SAML**.
1. In your IdP, enter the following values from the form.

   | Field | Value |
   | :--- | :--- |
   | Entity ID | `urn:acme:portal` |
   | ACS URL | `https://portal.acme.example/saml/acs` |

1. In the "IdP Metadata URL" field, paste the metadata URL from your IdP. For example, `https://YOUR-IDP/app/metadata.xml`.
1. Click **Test connection**. If the test succeeds, a green check mark appears. If it fails, see [Troubleshooting](#troubleshooting).
1. Optionally, to require members to sign in through your IdP, toggle **Enforce SSO** on.

   > [!WARNING]
   > When you turn on SSO enforcement, all members except owners are signed out immediately. They must sign in again through your IdP.

1. Click **Save**.

## Changing the session length

By default, SSO sessions end after 30 minutes of inactivity. To change this, go to **Security** > **Sessions** in the admin console and enter a value from 15 to 720 minutes.

## Troubleshooting

### "SAML response signature invalid"

This error most likely means the certificate in your IdP was rotated. Download the metadata from your IdP again, then paste the metadata URL into the "IdP Metadata URL" field. Certificates for Acme Portal are valid for 3 years.

### "User not provisioned"

The user's email address doesn't exist in Acme Portal yet. Invite the user first. In the admin console, go to **People** > **Invite**.

### Other errors

If the connection test still fails, contact support at support@acme.example.
