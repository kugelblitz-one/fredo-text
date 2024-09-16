// add text files here
module.exports = {
  tldr: require('./tldr.text.json'),
  share: require('./share.text.json'),
  gpt: require('./gpt.text.js'),
  helper: require('./helper.js'),
  contact: require('./contact.text.json'),
  image: require('./image.text.json'),
  imageToText: require('./imageToText.text.js'),
  privacyPolicy: require('./privacyPolicy.text.json'),
  reminder: require('./reminder.text.js'),
  note: require('./note.text.js'),
  templates: {
    verifyCode: require('./templates/verifyCode.tamplate')
  }
  errors: require('./errors.text.js'),
  transcribe: require('./transcribe.text'),
  help: require('./help.text.json'),
  feedback: require('./feedback.text.json'),
  timezone: require('./timezone.text.json'),
  ignore: require('./ignore.text.js'),
  calendar: require('./calendar.text.js'),
  mute: require('./mute.text.json'),
  pmf: require('./pmf.text.json'),
  onboarding: require('./onboarding.text.json'),
}
