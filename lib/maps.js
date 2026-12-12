import business from '../docs/business-information.json' with { type: 'json' };

export const classroomAddress = [
  business.address.streetAddress,
  business.address.addressLocality,
  business.address.addressRegion + ' ' + business.address.postalCode,
].join(', ');

export function classroomDirections(origin) {
  const query = new URLSearchParams({
    api: '1',
    destination: business.businessName + ', ' + classroomAddress,
    destination_place_id: business.googleBusinessProfile.placeId,
  });
  if (origin) query.set('origin', origin);
  return 'https://www.google.com/maps/dir/?' + query;
}
