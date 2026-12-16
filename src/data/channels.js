// Where an update came from: the channel tabs and buttons, with the text box placeholder for each
export const CHANNEL_OPTIONS = [
  { id: 'email', label: 'מייל', icon: 'mail', placeholder: 'הדביקי כאן את המייל מהמעסיק' },
  { id: 'whatsapp', label: 'וואטסאפ', icon: 'chat', placeholder: 'הדביקי כאן את ההודעה מהוואטסאפ' },
  { id: 'phone', label: 'שיחה', icon: 'phone', placeholder: 'כתבי מה נאמר בשיחה' },
]

export const channelPlaceholder = (id) => CHANNEL_OPTIONS.find((c) => c.id === id)?.placeholder
