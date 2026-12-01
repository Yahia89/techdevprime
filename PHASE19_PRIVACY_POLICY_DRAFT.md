# Textify Privacy Policy

Draft for owner review. Before publishing, add the effective date and privacy contact, confirm service-provider handling and retention, and verify that the policy matches the release settings and App Store privacy answers.

## Information Textify uses

Textify uses Firebase Authentication to manage account access. When you sign in with Apple, Textify receives an account identifier and any name and email address Apple shares with the app. If you choose Hide My Email, Apple may share a relay address. Guest use has a separate app identity so Textify can operate the service and enforce usage limits.

Textify sends the image region you choose for recognition to Google Cloud Vision through its Firebase service. Scans and results you save to the Library stay on your device unless you choose to share them or use the PDF cloud features described below.

When you request page usage for a PDF, Textify uploads the file to Google Cloud Storage to inspect the selected pages and prepare a quote. After you confirm processing, Textify sends pages that need OCR to Google Cloud Vision. Textify associates the job, filename, page selection, extracted text, and processing status with your account so you can retrieve your result and manage your jobs. A processing copy is used even with cloud backup off. Turning on cloud backup saves a separate original for your account and uses your plan’s storage allowance.

Apple bills Textify subscriptions through the App Store. Textify and RevenueCat use account and transaction identifiers, product, subscription status, and renewal or expiration information to activate benefits, restore purchases, apply usage limits, handle billing events, and report subscription activity. Textify does not receive your payment card details from Apple.

Where PDF completion notifications are available, opting in lets Textify store an installation identifier, push token, and language preference to deliver an alert through Expo Push Service and Apple Push Notification service. The alert uses a generic completion message. The app checks whether your account can open the job when you tap it. You can change notification permission in iOS Settings.

Textify uses account, usage, and service-security records to limit abuse, protect documents, calculate plan usage, and resolve processing errors. Firebase and Google Cloud run authentication, request verification, storage, and document processing. RevenueCat processes subscription information and can receive a device identifier and technical request information from its SDK. Expo and Apple deliver optional alerts. Textify does not use document content or subscription information for advertising.

## Retention, deletion, and choices

Textify keeps job and result data so you can recover processing and open your results. Processing files and results can remain in service storage after a job finishes. If you chose to keep an original in the cloud, it is stored separately and is available through your authorized account.

Use the job’s deletion action in PDF Jobs to remove an eligible job and its hosted files. Use the account deletion option in Profile to request deletion of your Textify account and its associated hosted data. Files already saved or exported to your device are managed separately. Google Cloud Storage can retain recoverable copies of deleted PDF objects for seven days before permanent removal. Some subscription records may still be retained by Apple or RevenueCat. Manage an active subscription in your Apple Account settings.

## Contact

For questions about the policy, data handling, or deletion, contact Textify at **[owner to supply a monitored privacy contact]**.
