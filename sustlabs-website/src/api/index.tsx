export type SmartDbLeadPayload = {
  comment: string
  email: string
  lookingFor?: string
  name: string
  phone: string
  propertyType?: string
  source: string
  utmAdgroup?: string
  utmCampaign?: string
  utmCreative?: string
  utmDevice?: string
  utmKeyword?: string
  utmMedium?: string
  utmPlacement?: string
  utmSource?: string
}

const GOOGLE_SHEETS_LEAD_ENDPOINT = 'https://script.google.com/macros/s/AKfycbwyHsBhUFHNmw7sQq_68BBsUcwkrJew1a1w8Rk7km0jtNBSYgVzslgd0fKjTx8GTN6L/exec'

export async function submitSmartDbLead(payload: SmartDbLeadPayload) {
  await fetch(GOOGLE_SHEETS_LEAD_ENDPOINT, {
    method: 'POST',
    mode: 'no-cors',
    body: JSON.stringify({
      comment: payload.comment ?? '',
      name: payload.name,
      email: payload.email,
      looking_for: payload.lookingFor ?? '',
      phone: payload.phone,
      property_type: payload.propertyType ?? '',
      source: payload.source,
      utm_adgroup: payload.utmAdgroup ?? '',
      utm_campaign: payload.utmCampaign ?? '',
      utm_creative: payload.utmCreative ?? '',
      utm_device: payload.utmDevice ?? '',
      utm_keyword: payload.utmKeyword ?? '',
      utm_medium: payload.utmMedium ?? '',
      utm_placement: payload.utmPlacement ?? '',
      utm_source: payload.utmSource ?? ''
    }),
  })
}
