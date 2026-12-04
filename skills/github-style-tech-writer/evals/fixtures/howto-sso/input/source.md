# How To Setup Single Sign On (SSO) For Your Acme Portal Organisation!!! 🔐

## Overview

In today's world, security is more important than ever — and that's exactly why Acme Portal offers robust, enterprise-grade Single Sign-On that seamlessly integrates with your existing identity provider. SSO basically lets your users log in once and access everything, which is great for productivity and also for security.

You should probably read this whole guide before starting. It's worth noting that only Organisation Owners are able to perform the configuration of SSO, so if you're not an owner you might want to ask one of them.

## Steps

- First you will want to go to the admin console, which can be found at https://portal.acme.example/admin. Once there, the Security tab should be clicked on, and then you'll see a section called "Authentication" where Single Sign-On is located.
- Click on the "Configure SAML" button. A form is displayed. The form has various fields, e.g. the Entity ID, the ACS URL, and the IdP Metadata URL.
- The Entity ID and ACS URL need to be copied over to your IdP (Okta, Azure AD, etc). The ACS URL is always https://portal.acme.example/saml/acs and the Entity ID is urn:acme:portal.
- Now paste in the metadata URL from your IdP into the "IdP Metadata URL" field. It should look something like https://YOUR-IDP/app/metadata.xml
- Hit "Test connection". If it works you'll see a green tick ✅. If it doesn't, see the troubleshooting section further down, or contact support at support@acme.example.
- Once the test has been passed, toggle "Enforce SSO" on. NOTE: when enforcement is turned on, all members except Owners will be signed out immediately and will need to sign in again via the IdP!!
- Click Save. Done! 🎉

Oh also, the session length for SSO users defaults to 30 minutes of inactivity but can be changed under Security > Sessions, anywhere from 15 to 720 minutes.

## Troubleshooting

If you get the error "SAML response signature invalid" it's most likely that the certificate in your IdP has been rotated. Simply re-download the metadata and paste the URL in again. Certificates for Acme Portal are valid for 3 years.

If you get "User not provisioned", the user's email doesn't exist in Acme Portal yet - they need to be invited first under People > Invite.

## Conclusion

And that's it! You've now successfully leveraged SSO to empower your team with a streamlined, secure login experience. Happy securing!
