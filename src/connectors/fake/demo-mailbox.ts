import type { Address, Attachment, FolderRole } from '../../core/mail-provider';

/** Every person, company and address here is made up, on reserved domains. */

export interface SeedFolder {
  id: string;
  name: string;
  role: FolderRole;
}

export interface SeedMessage {
  id: string;
  folderId: string;
  from: Address;
  subject: string;
  /** Minutes before the demo opens. */
  age: number;
  unread?: boolean;
  text: string;
  html?: string;
  attachments?: Attachment[];
}

export const owner: Address = { name: 'Sam Rivera', email: 'sam@fernmail.example' };

export const folders: SeedFolder[] = [
  { id: 'inbox', name: 'Inbox', role: 'inbox' },
  { id: 'sent', name: 'Sent', role: 'sent' },
  { id: 'archive', name: 'Archive', role: 'archive' },
  { id: 'junk', name: 'Junk', role: 'junk' },
];

const nora: Address = { name: 'Nora Quill', email: 'nora@harborpine.example' };
const tobias: Address = { name: 'Tobias Renn', email: 'tobias@renn.example' };

export const messages: SeedMessage[] = [
  {
    id: 'kite-security',
    folderId: 'inbox',
    from: { name: 'PaperKite Bank', email: 'security@paperkite-alerts.test' },
    subject: 'Unusual sign-in: confirm your account today',
    age: 25,
    unread: true,
    text: 'We noticed an unusual sign-in. Confirm your account at https://paperkite.example/verify',
    html: `<p>Hello,</p>
<p>We noticed an unusual sign-in to your account. Please confirm it is you within 24 hours:</p>
<p><a href="https://paperkite.example.session-check.test/verify">https://paperkite.example/verify</a></p>
<p>PaperKite Bank security team</p>`,
  },
  {
    id: 'lantern-news',
    folderId: 'inbox',
    from: { name: 'Lantern Books', email: 'news@lanternbooks.example' },
    subject: 'Five quiet novels for long evenings',
    age: 90,
    unread: true,
    text: 'Five quiet novels for long evenings. Read the list at https://lanternbooks.example/winter',
    html: `<img src="https://images.lanternbooks.example/winter-banner.jpg" alt="Winter reading" width="560" height="180">
<h2 style="font-family: Georgia, serif">Five quiet novels for long evenings</h2>
<p>Our booksellers picked five books to read slowly.</p>
<ol><li>The Salt Orchard</li><li>A Map of Small Rooms</li><li>Winter Ferry</li><li>The Clockmaker's Garden</li><li>Low Tide Letters</li></ol>
<p><a href="https://lanternbooks.example/winter">Read the list</a></p>
<img src="https://track.lanternbooks.example/open.gif?reader=sam" width="1" height="1" alt="">`,
  },
  {
    id: 'nora-proofs',
    folderId: 'inbox',
    from: nora,
    subject: 'Proofs for the spring catalogue',
    age: 200,
    unread: true,
    text: `Hi Sam,

The proofs are attached. Page 4 still has the old opening hours, everything else looks right to me.

Could you take a look before Friday?

Nora`,
    attachments: [{ name: 'spring-catalogue-proofs.pdf', mimeType: 'application/pdf', size: 1_842_000 }],
  },
  {
    id: 'tobias-hike',
    folderId: 'inbox',
    from: tobias,
    subject: 'Sunday walk?',
    age: 1500,
    text: `The forecast is dry for Sunday. Old mill path, 10:00 at the bridge?

I'll bring the thermos.

T.`,
  },
  {
    id: 'tumbleweed-invoice',
    folderId: 'inbox',
    from: { name: 'Tumbleweed Cycles', email: 'hello@tumbleweedcycles.example' },
    subject: 'Your bike is ready to collect',
    age: 2900,
    text: 'New brake pads fitted and gears adjusted. We are open until 18:00.',
  },
  {
    id: 'sent-nora',
    folderId: 'sent',
    from: owner,
    subject: 'Catalogue timing',
    age: 3200,
    text: 'Nora, send the proofs whenever they are ready and I will read them the same week. Sam',
  },
  {
    id: 'archive-flat',
    folderId: 'archive',
    from: { name: 'Maple Court Residents', email: 'board@maplecourt.example' },
    subject: 'Minutes of the autumn meeting',
    age: 20000,
    text: 'The minutes are on the notice board. Stairwell painting starts in spring.',
  },
  {
    id: 'junk-prize',
    folderId: 'junk',
    from: { name: 'Prize Desk', email: 'winner@lucky-draw.test' },
    subject: 'You have been selected!!!',
    age: 4000,
    unread: true,
    text: 'Claim your prize now.',
  },
];

/** Arrives while the demo is open. */
export const liveMessage: Omit<SeedMessage, 'age'> = {
  id: 'nora-live',
  folderId: 'inbox',
  from: nora,
  subject: 'Are we still on for Thursday?',
  unread: true,
  text: `Sam, quick one: are we still on for Thursday at 16:00?

N.`,
};
