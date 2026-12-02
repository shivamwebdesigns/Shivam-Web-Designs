/**
 * ShivamWebDesigns - Client Onboarding Form builder
 *
 * HOW TO RUN (one time, about 2 minutes):
 * 1. Go to https://script.google.com and click "New project".
 * 2. Delete the sample code and paste this whole file.
 * 3. Click Save, choose the function "createClientOnboardingForm" in the
 *    dropdown at the top, then click Run.
 * 4. Click "Review permissions", pick your Google account, and Allow.
 *    (If you see "Google hasn't verified this app", click Advanced, then
 *    "Go to project (unsafe)". It is your own script.)
 * 5. Open "Execution log" at the bottom. It prints two links:
 *    - Edit link: where you change the form
 *    - Client link: the link you send to clients
 * 6. Open the form, then Settings, and turn on:
 *    - Responses: "Send responders a copy of their response" = Always
 *    - Responses tab, three-dot menu: "Get email notifications for new responses"
 */
function createClientOnboardingForm() {
  var form = FormApp.create('ShivamWebDesigns Client Onboarding Form');

  form.setDescription(
    'Welcome to ShivamWebDesigns! Please fill in this form so I can start your website. ' +
    'It takes about 5 minutes. Questions? WhatsApp +91 78619 65480.'
  );
  form.setCollectEmail(true);
  form.setProgressBar(true);
  form.setShowLinkToRespondAgain(false);
  form.setConfirmationMessage(
    'Thank you! I have received your details. Next steps: pay the 50% advance, ' +
    'upload your files to the shared Google Drive folder, and we will book your ' +
    'kickoff call on Google Meet. - Shivam, ShivamWebDesigns'
  );

  // 1. About you
  form.addSectionHeaderItem().setTitle('1. About you');
  text_(form, 'Full name', true);
  text_(form, 'Business or brand name', true);
  text_(form, 'WhatsApp number', true);
  text_(form, 'City and state', false);

  // 2. Package
  form.addPageBreakItem().setTitle('2. Package');
  choice_(form, 'Package chosen',
    ['Starter - ₹999', 'Growth - ₹1,999', 'Pro - ₹2,999'], true);
  paragraph_(form, 'Add-ons or special requests', false);

  // 3. Your business
  form.addPageBreakItem().setTitle('3. Your business');
  paragraph_(form, 'What does your business do?', true);
  paragraph_(form, 'List your services or products', true);
  paragraph_(form, 'Who are your customers?', false);
  text_(form, 'Tagline, if you have one', false);
  form.addCheckboxItem()
    .setTitle('What should visitors do on your site?')
    .setChoiceValues(['Call you', 'Message on WhatsApp', 'Fill an enquiry form',
                      'Visit your shop', 'Buy online', 'Book a service'])
    .setRequired(true);

  // 4. Design
  form.addPageBreakItem().setTitle('4. Design');
  text_(form, 'Preferred colors', false);
  paragraph_(form, '2-3 websites you like (paste links)', false);
  choice_(form, 'Style you prefer',
    ['Minimal and clean', 'Bold and colorful', 'Dark and modern',
     'Professional and corporate', 'Not sure'], false);
  choice_(form, 'Do you have a logo?', ['Yes', 'No', 'Need help'], true);

  // 5. Domain and content
  form.addPageBreakItem().setTitle('5. Domain and content');
  choice_(form, 'Do you own a domain?', ['Yes', 'No', 'Not sure'], true);
  text_(form, 'Preferred domain name', false);
  choice_(form, 'Do you have photos and text ready?',
    ['Yes, all of it', 'Some of it', 'No, I need help'], true);
  var drive = text_(form, 'Link to your Google Drive folder', false);
  drive.setHelpText('Upload your logo, photos, and text to the folder I share with you, then paste its link here.');
  paragraph_(form, 'Social media links', false);
  paragraph_(form, 'Business address, hours, and Google Maps link', false);

  // 6. Timeline
  form.addPageBreakItem().setTitle('6. Timeline');
  form.addDateItem().setTitle('Ideal launch date').setRequired(false);
  paragraph_(form, 'Anything else I should know?', false);

  // 7. Agreement
  form.addPageBreakItem()
    .setTitle('7. Agreement')
    .setHelpText(
      'Please tick all three boxes and type your full name. This counts as your ' +
      'acceptance of the ShivamWebDesigns Service Agreement. No signature or ' +
      'special app is needed.'
    );
  form.addCheckboxItem()
    .setTitle('Service Agreement')
    .setChoiceValues(['I have read the ShivamWebDesigns Service Agreement and agree to its terms.'])
    .setRequired(true);
  form.addCheckboxItem()
    .setTitle('Revisions')
    .setChoiceValues(['I understand the package includes 3 free revision rounds, and each additional feedback cycle costs ₹399.'])
    .setRequired(true);
  form.addCheckboxItem()
    .setTitle('Payment')
    .setChoiceValues(['I understand payment is 50% advance before work starts and 50% before handover, and that handover happens only after full payment.'])
    .setRequired(true);
  text_(form, 'Type your full name as your signature', true);
  form.addDateItem().setTitle('Date').setRequired(true);

  try { form.setPublished(true); } catch (e) { /* older Forms: already published */ }

  Logger.log('Edit link (for you): ' + form.getEditUrl());
  Logger.log('Client link (send this to clients): ' + form.getPublishedUrl());
}

function text_(form, title, required) {
  return form.addTextItem().setTitle(title).setRequired(required);
}
function paragraph_(form, title, required) {
  return form.addParagraphTextItem().setTitle(title).setRequired(required);
}
function choice_(form, title, choices, required) {
  return form.addMultipleChoiceItem()
    .setTitle(title).setChoiceValues(choices).setRequired(required);
}
