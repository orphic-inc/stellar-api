import type {
  AnnounceVisibility,
  Prisma,
  RegistrationStatus
} from '@prisma/client';

// ADR-0036: the IRC audience cannot be wider than the catalog's audience.
// Only open communities can opt into the public channel.
export const announcesPrivately = (community: {
  registrationStatus: RegistrationStatus | null;
  announceVisibility: AnnounceVisibility | null;
}): boolean =>
  community.registrationStatus !== 'open' ||
  community.announceVisibility === 'PRIVATE';

// Same rule for periodic membership reconciliation, even between releases.
export const privateAnnounceWhere = {
  OR: [
    { registrationStatus: { not: 'open' } },
    { announceVisibility: 'PRIVATE' }
  ]
} satisfies Prisma.CommunityWhereInput;
