# Setting up single sign-on (SSO) for your organization

Single sign-on (SSO) lets members of your organization sign in once through your identity provider (IdP) and access Acme Portal without separate credentials.

## Prerequisites

- You must be an organization owner. Only owners can configure SSO.
- You need admin access to your IdP, such as Okta or Azure AD.

## Configuring SAML SSO

1. Go to the [admin console](https://portal.acme.example/admin).
1. Click the **Security** tab.
1. Under **Authentication**, find **Single Sign-On**, and then click **Configure SAML**.
1. In your IdP, enter the following values from the form:

   | Field | Value |
   | --- | --- |
   | Entity ID | `urn:acme:portal` |
   | ACS URL | `https://portal.acme.example/saml/acs` |

1. In the **IdP Metadata URL** field, paste the metadata URL from your IdP. For example, `https://YOUR-IDP/app/metadata.xml`.
1. Click **Test connection**. A green check mark (✅) indicates success. If the test fails, see [Troubleshooting](#troubleshooting).
1. Optionally, to require SSO for all members, toggle **Enforce SSO** on.

   > [!WARNING]
   > When you enable enforcement, all members except owners are signed out immediately. They must sign in again through your IdP.

1. Click **Save**.

## Configuring session length

By default, SSO sessions expire after 30 minutes of inactivity. To change this, go to **Security** > **Sessions** and enter a value from 15 to 720 minutes.

## Troubleshooting

### "SAML response signature invalid"

This error usually means the certificate in your IdP was rotated. Download the metadata again, and then paste the new metadata URL into the **IdP Metadata URL** field.

Acme Portal certificates are valid for 3 years.

### "User not provisioned"

The user's email address doesn't exist in Acme Portal yet. Invite the user first by going to **People** > **Invite**.

## Further help

If you still can't connect, contact [support@acme.example](mailto:support@acme.example).
