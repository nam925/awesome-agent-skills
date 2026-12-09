# Configuring single sign-on for your organization

Configure single sign-on (SSO) so that users in your Acme Portal organization sign in once through your identity provider (IdP).

Only organization owners can configure SSO. If you are not an owner, ask one.

## Configuring SAML SSO

1. Go to the admin console at https://portal.acme.example/admin.
1. Click the **Security** tab.
1. In the "Authentication" section, find **Single Sign-On**, and then click **Configure SAML**.
1. Copy the **Entity ID** and **ACS URL** values from the form to your IdP (for example, Okta or Azure AD).
   * The ACS URL is always `https://portal.acme.example/saml/acs`.
   * The Entity ID is `urn:acme:portal`.
1. In the **IdP Metadata URL** field, paste the metadata URL from your IdP. The URL looks like `https://YOUR-IDP/app/metadata.xml`.
1. Click **Test connection**. If the test succeeds, a green tick appears.
1. Toggle **Enforce SSO** on.

   > [!WARNING]
   > When you turn on enforcement, all members except owners are signed out immediately and must sign in again through the IdP.

1. Click **Save**.

## Changing the SSO session length

By default, SSO sessions end after 30 minutes of inactivity. To change the session length, go to **Security** > **Sessions**. You can set a value from 15 to 720 minutes.

## Troubleshooting

If **Test connection** fails, see the following errors. You can also contact support at support@acme.example.

### Error: `SAML response signature invalid`

The certificate in your IdP has probably been rotated. Download the metadata again, and paste the URL into the **IdP Metadata URL** field again. Certificates for Acme Portal are valid for 3 years.

### Error: `User not provisioned`

The user's email address does not exist in Acme Portal yet. Invite the user first, under **People** > **Invite**.
