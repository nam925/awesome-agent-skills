# Configuring single sign-on for your Acme Portal organisation

You can configure SAML single sign-on (SSO) for your Acme Portal organisation so that your users sign in once, through your identity provider (IdP), and get access to everything.

Organisation Owners can configure SSO.

## Configuring SAML SSO

You need your IdP, such as Okta or Azure AD, to complete these steps.

1. Go to the admin console at https://portal.acme.example/admin.
1. Click the **Security** tab.
1. In the "Authentication" section, under Single Sign-On, click **Configure SAML**. A form with the **Entity ID**, **ACS URL** and **IdP Metadata URL** fields opens.
1. In your IdP, enter the Entity ID and the ACS URL from the form:
   * Entity ID: `urn:acme:portal`
   * ACS URL: `https://portal.acme.example/saml/acs`
1. In the **IdP Metadata URL** field, paste the metadata URL from your IdP. The URL looks like `https://YOUR-IDP/app/metadata.xml`, where `YOUR-IDP` is the address of your IdP.
1. Click **Test connection**. If the test passes, a green tick appears. If it fails, see [Troubleshooting](#troubleshooting), later in this article, or contact support at support@acme.example.
1. After the test passes, turn on **Enforce SSO**.

   > [!WARNING]
   > When you turn on enforcement, Acme Portal immediately signs out all members except Owners. They must sign in again through your IdP.

1. Click **Save**.

## Changing the session length for SSO users

By default, an SSO user's session ends after 30 minutes of inactivity. You can set the session length to any value from 15 to 720 minutes.

1. In the admin console, click the **Security** tab.
1. Click **Sessions**.
1. Change the session length to a value from 15 to 720 minutes.

## Troubleshooting

### Error: `SAML response signature invalid`

This error most likely means that the certificate in your IdP was rotated. Download the metadata from your IdP again, then paste the URL into the **IdP Metadata URL** field again. Acme Portal certificates are valid for 3 years.

### Error: `User not provisioned`

The user's email address does not exist in Acme Portal yet. Invite the user first: click **People**, then click **Invite**.
