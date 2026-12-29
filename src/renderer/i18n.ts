import type { FolderRole } from '../core/mail-provider';

const en = {
  demo: 'Demo with made-up mail. Nothing is sent.',
  compose: 'Compose',
  folders: 'Folders',
  messages: 'Messages',
  unread: 'unread',
  noMessages: 'No messages here.',
  selectMessage: 'Select a message to read it.',
  to: 'To',
  subject: 'Subject',
  body: 'Message',
  send: 'Send',
  cancel: 'Cancel',
  invalidRecipient: 'Write at least one valid address.',
  sendFailed: 'The message could not be sent.',
  loadFailed: 'Something went wrong loading your mail.',
  sent: 'Message sent.',
  newMail: 'New message from',
  blockedImages: 'Remote images blocked:',
  attachments: 'Attachments',
  openQuestion: 'Open this link?',
  destination: 'It leads to',
  misleading: 'Careful: the text of this link shows a different address from where it leads.',
  open: 'Open link',
  noSubject: '(no subject)',
  inbox: 'Inbox',
  sentFolder: 'Sent',
  drafts: 'Drafts',
  archive: 'Archive',
  junk: 'Junk',
  trash: 'Trash',
};

const es: typeof en = {
  demo: 'Demo con correo inventado. No se envía nada.',
  compose: 'Redactar',
  folders: 'Carpetas',
  messages: 'Mensajes',
  unread: 'sin leer',
  noMessages: 'Aquí no hay mensajes.',
  selectMessage: 'Elige un mensaje para leerlo.',
  to: 'Para',
  subject: 'Asunto',
  body: 'Mensaje',
  send: 'Enviar',
  cancel: 'Cancelar',
  invalidRecipient: 'Escribe al menos una dirección válida.',
  sendFailed: 'No se ha podido enviar el mensaje.',
  loadFailed: 'Algo ha fallado al cargar tu correo.',
  sent: 'Mensaje enviado.',
  newMail: 'Mensaje nuevo de',
  blockedImages: 'Imágenes remotas bloqueadas:',
  attachments: 'Adjuntos',
  openQuestion: '¿Abrir este enlace?',
  destination: 'Lleva a',
  misleading: 'Cuidado: el texto de este enlace muestra una dirección distinta de a la que lleva.',
  open: 'Abrir enlace',
  noSubject: '(sin asunto)',
  inbox: 'Bandeja de entrada',
  sentFolder: 'Enviados',
  drafts: 'Borradores',
  archive: 'Archivo',
  junk: 'Spam',
  trash: 'Papelera',
};

export const language = navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en';
export const t = language === 'es' ? es : en;

export function folderName(role: FolderRole, name: string): string {
  if (role === 'other') return name;
  return role === 'sent' ? t.sentFolder : t[role];
}
