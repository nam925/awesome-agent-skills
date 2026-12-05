# Setting up single sign-on for your organisation

Set up single sign-on (SSO) in Acme Portal so people sign in once through your identity provider (IdP) and access everything.

Only Organisation Owners can configure SSO. If you are not an owner, ask one.

## Configuring SAML single sign-on

1. Go to the admin console at https://portal.acme.example/admin.
1. Click the **Security** tab.
1. Under "Authentication", find Single Sign-On.
1. Click **Configure SAML**. The form includes the **Entity ID**, **ACS URL** and **IdP Metadata URL** fields.
1. Copy the **Entity ID** and **ACS URL** values to your IdP, such as Okta or Azure AD. The ACS URL is always `https://portal.acme.example/saml/acs`, and the Entity ID is `urn:acme:portal`.
1. In the **IdP Metadata URL** field, paste the metadata URL from your IdP. It looks similar to `https://YOUR-IDP/app/metadata.xml`.
1. Click **Test connection**. If the test succeeds, a green tick appears. If it fails, see [Troubleshooting](#troubleshooting), or contact support at support@acme.example.
1. After the test passes, toggle **Enforce SSO** on.

   > [!WARNING]
   > When you turn on enforcement, all members except Owners are signed out immediately. They must sign in again through the IdP.

1. Click **Save**.

## Changing the session length

By default, the session length for SSO users is 30 minutes of inactivity. To change it, go to **Security** > **Sessions** and set a value from 15 to 720 minutes.

## Troubleshooting

### Error: `SAML response signature invalid`

The certificate in your IdP has most likely been rotated. Download the metadata again and paste the URL into the **IdP Metadata URL** field again. Certificates for Acme Portal are valid for 3 years.

### Error: `User not provisioned`

The person's email does not exist in Acme Portal yet. Invite them first under **People** > **Invite**.
