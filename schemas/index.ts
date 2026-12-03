import { z } from 'zod';

export const datedSchema = z.object({
  updated_at: z.date(),
  created_at: z.date(),
});

export function createPaginatedResponseSchema<T extends z.ZodTypeAny>(
  itemSchema: T,
) {
  return z.object({
    metadata: z.object({
      page: z.number(),
      page_size: z.number(),
      total_count: z.number(),
    }),
    items: z.array(itemSchema),
  });
}

const numId = z.number().int().positive();

export const keySchema = datedSchema.extend({
  id: numId,
  name: z.string().nullable(),
  is_testing: z.boolean(),
  token: z.string(),
});

export const supportedCurrencySchema = z.enum([
  'CAD',
  'CHF',
  'EUR',
  'GBP',
  'HKD',
  'USD',
]);
export const additionalServiceSchema = z.enum([
  'assembly',
  'debris_disposal',
  'deinstallation',
  'destination_additional_labor',
  'destination_building_coi',
  'destination_condition_check',
  'destination_full_condition_report',
  'destination_unpacking',
  'double_blind_bols',
  'installation',
  'origin_building_coi',
  'origin_condition_check',
  'origin_full_condition_report',
  'placement',
  'signature_delivery',
  'tarmac_supervision',
]);

export const accessRetrictionSchema = z.enum([
  'elevator_only',
  'freight_elevator',
  'loading_dock',
  'loading_dock_low',
  'low_clearance',
  'non_paved',
  'stairs_only',
  'steep_gradient',
]);

// Whether a location is a home or a business. Null on a location when it was not given.
export const locationTypeSchema = z.enum(['commercial', 'residential']);

const packingSubTypeSchema = z.enum([
  'alcohol_case',
  'lay_flat_wine_box',
  'blanket',
  'wardrobe_box',
  'cardboard_box',
  'chandelier_box',
  'chair_box',
  'dinnerware_box',
  'fedex_small_box',
  'fedex_medium_box',
  'fedex_large_box',
  'cbin_closed',
  'cbin_open',
  'ply_box',
  'fine_art_econo_crate',
  'fine_art_international_crate',
  'econo_crate',
  'international_econo_crate',
  'furniture_crate',
  'international_furniture_crate',
  'parcel_crate',
  'museum_crate',
  'international_museum_crate',
  'foam_lined_box',
  'cavity_box',
  'strongbox',
  'strongbox_airseapacking',
  'double_box',
  'double_box_airseapacking',
  'travel_frame',
  'travel_frame_art',
  'travel_frame_other',
  'a_frame',
  'slat_crate',
  'tri_wall_crate',
  'lockbox',
  'no_packing',
  'pallet',
  'international_pallet',
  'portfolio',
  'flat_mailer',
  'rug_rolled',
  'shadow_box',
  'slipcase',
  'slipcase_glass_tape',
  'poly_cardboard',
  'bubble_cardboard',
  'garment_bag',
  'poly_only',
  'dartek_only',
  'bubble_only',
  'cling_wrap',
  'cbin_communal',
  'sonotube',
  'stabilizing_box',
  'shipping_tube_small',
  'shipping_tube_large',
]);

const objectMaterialSchema = z.enum([
  'stone_marble',
  'precious_stones',
  'fiber_synthetic',
  'fabric_natural',
  'taxidermy',
  'carbon_fiber',
  'live_animal',
  'paper',
  'glass',
  'presious_metals',
  'particleboard',
  'styrofoam',
  'wood',
  'photo_film',
  'sand',
  'metal',
  'plexiglass',
  'aquatic_life',
  'canvas',
  'drywall',
  'hard_plastic',
  'vinyl',
  'soft_plastic',
  'leather',
  'rubber',
  'concreate',
  'paint',
  'electronics',
  'fiber_natural',
  'gas',
  'fabric_synthetic',
  'CITES',
  'liquids',
  'salts',
]);

const objectSubTypeSchema = z.enum([
  'accessories',
  'antique_arms',
  'armoire_dresser',
  'armor',
  'bedframe',
  'beer_barrel',
  'beer_bottle',
  'beer_case',
  'book',
  'bookcase_storage',
  'bowl',
  'bracelet',
  'brooch',
  'bus',
  'camera_electrical',
  'candelabra_candlestick',
  'car',
  'carpet_rug',
  'carriage',
  'cello',
  'ceramic',
  'chair',
  'chandelier',
  'clock',
  'clothing',
  'coin',
  'collectible_apparel',
  'comic_book_magazine',
  'cufflinks',
  'decorative_knife',
  'decorative_sword',
  'decoy',
  'desk_vanity',
  'dinnerware',
  'document_manuscript',
  'drums',
  'earrings',
  'eyeglasses',
  'figurine_doll',
  'firearm_weapon',
  'flatware',
  'floor_lamp',
  'floor_lamp_shade',
  'folding_screen',
  'footwear',
  'fossil',
  'game_balls',
  'glass_sculpture',
  'glassware',
  'guitar',
  'handbag',
  'headboard',
  'hunting_fishing',
  'lighting_fixture',
  'limousine',
  'media_console',
  'medical_equipment',
  'memorabilia',
  'mineral',
  'miniature_model',
  'mirror',
  'mixed_media_framed',
  'mixed_media_framed_glass',
  'mixed_media_framed_plexi',
  'mixed_media_unframed',
  'motorcycle',
  'musical_instrument',
  'necklace',
  'neon',
  'neon_sign',
  'new_media',
  'nightstand',
  'object_of_vertu',
  'other',
  'other_alcohols',
  'other_art',
  'other_automotive',
  'other_collectibles',
  'other_decorative_arts',
  'other_fashion',
  'other_furniture',
  'other_jewelry',
  'ottoman',
  'painting_framed',
  'painting_framed_glass',
  'painting_framed_plexi',
  'painting_unframed',
  'pedestal',
  'pedestal_case_glass',
  'pedestal_case_plexi',
  'photograph_framed',
  'photograph_framed_glass',
  'photograph_framed_plexi',
  'photograph_unframed',
  'piano',
  'pillow',
  'plaque',
  'porcelain_bowl',
  'porcelain_plate',
  'poster',
  'precious_stones',
  'prepacked_box',
  'prop',
  'record',
  'ring',
  'sconce',
  'sculpture',
  'serveware',
  'set',
  'sidecar',
  'snuff_box_cigarette_case',
  'sofa_loveseat_chaise',
  'spirits_barrel',
  'spirits_bottle',
  'spirits_case',
  'stamp',
  'table',
  'table_lamp',
  'table_lamp_shade',
  'tabletop_accessory',
  'tapestry',
  'taxidermy',
  'toy',
  'trading_card',
  'trailer',
  'trophy',
  'van',
  'vase_vessel',
  'violin',
  'watch',
  'wine_barrel',
  'wine_bottle',
  'wine_case',
  'work_on_paper_framed',
  'work_on_paper_framed_glass',
  'work_on_paper_framed_plexi',
  'work_on_paper_rolled',
  'work_on_paper_unframed',
]);

export const quoteTypeSchema = z.enum([
  'parcel',
  'premium',
  'select',
  'self_ship',
]);
export const quotingStrategySchema = z.enum([
  'all_rates',
  'best_rate',
  'compare_carriers',
]);
export const disqualificationResonSchema = z.enum([
  'cannot_be_packed',
  'client_timeout_reached',
  'external_service_unavailable',
  'object_not_supported',
  'out_of_network',
  'over_size',
  'over_value',
  'over_volume',
  'over_weight',
  'requested_service_unavailable',
  'too_many_items',
  'under_value',
  'under_volume',
  'under_weight',
]);
export const insuranceSchema = z.enum([
  'arta_transit_insurance',
  'no_arta_insurance',
]);
export const paymentProcessSchema = z.enum([
  'checkout',
  'checkout_direct',
  'invoicing',
]);
export const customsProcessSchema = z.enum(['ddu', 'ddp', 'ddp_optional']);
export const customsEndUseSchema = z.enum(['for_resale', 'not_for_resale']);
export const quoteRequestStatusSchema = z.enum([
  'cancelled',
  'closed',
  'disqualified',
  'expired',
  'in_progress',
  'pending',
  'quoted',
]);
export const parcelTransportServicesSchema = z.enum([
  'economy',
  'economy_freight',
  'ground',
  'next_day_air',
  'priority',
  'priority_freight',
  'second_day_air',
  'standard',
  'three_day',
]);
export const objectComponentsSchema = z.enum([
  'accessories',
  'antique_arms',
  'armoire_dresser',
  'armor',
  'bedframe',
  'beer_barrel',
  'beer_bottle',
  'beer_case',
  'book',
  'bookcase_storage',
  'bowl',
  'bracelet',
  'brooch',
  'bus',
  'camera_electrical',
  'candelabra_candlestick',
  'car',
  'carpet_rug',
  'carriage',
  'cello',
  'ceramic',
  'chair',
  'chandelier',
  'clock',
  'clothing',
  'coin',
  'collectible_apparel',
  'comic_book_magazine',
  'cufflinks',
  'decorative_knife',
  'decorative_sword',
  'decoy',
  'desk_vanity',
  'dinnerware',
  'document_manuscript',
  'drums',
  'earrings',
  'eyeglasses',
  'figurine_doll',
  'firearm_weapon',
  'flatware',
  'floor_lamp',
  'floor_lamp_shade',
  'folding_screen',
  'footwear',
  'fossil',
  'game_balls',
  'glass_sculpture',
  'glassware',
  'guitar',
  'handbag',
  'headboard',
  'hunting_fishing',
  'lighting_fixture',
  'limousine',
  'media_console',
  'medical_equipment',
  'memorabilia',
  'mineral',
  'miniature_model',
  'mirror',
  'mixed_media_framed',
  'mixed_media_framed_glass',
  'mixed_media_framed_plexi',
  'mixed_media_unframed',
  'motorcycle',
  'musical_instrument',
  'necklace',
  'neon',
  'neon_sign',
  'new_media',
  'nightstand',
  'object_of_vertu',
  'other',
  'other_alcohols',
  'other_art',
  'other_automotive',
  'other_collectibles',
  'other_decorative_arts',
  'other_fashion',
  'other_furniture',
  'other_jewelry',
  'ottoman',
  'painting_framed',
  'painting_framed_glass',
  'painting_framed_plexi',
  'painting_unframed',
  'pedestal',
  'pedestal_case_glass',
  'pedestal_case_plexi',
  'photograph_framed',
  'photograph_framed_glass',
  'photograph_framed_plexi',
  'photograph_unframed',
  'piano',
  'pillow',
  'plaque',
  'porcelain_bowl',
  'porcelain_plate',
  'poster',
  'precious_stones',
  'prop',
  'record',
  'ring',
  'sconce',
  'sculpture',
  'serveware',
  'set',
  'sidecar',
  'snuff_box_cigarette_case',
  'sofa_loveseat_chaise',
  'spirits_barrel',
  'spirits_bottle',
  'spirits_case',
  'stamp',
  'table',
  'table_lamp',
  'table_lamp_shade',
  'tabletop_accessory',
  'tapestry',
  'taxidermy',
  'toy',
  'trading_card',
  'trailer',
  'trophy',
  'van',
  'vase_vessel',
  'violin',
  'watch',
  'wine_barrel',
  'wine_bottle',
  'wine_case',
  'work_on_paper_framed',
  'work_on_paper_framed_glass',
  'work_on_paper_framed_plexi',
  'work_on_paper_rolled',
  'work_on_paper_unframed',
]);

export const contactSchema = z.object({
  name: z.string(),
  email_address: z.string().nullish(),
  phone_number: z.string().nullish(),
});

export const detailsSchema = z.object({
  materials: z.array(objectMaterialSchema).nullish(),
  creation_date: z.string().nullish(),
  creator: z.string().nullish(),
  notes: z.string().nullish(),
  title: z.string().nullish(),
  is_fragile: z.boolean().nullish(),
  is_cites: z.boolean().nullish(),
});

const zodNumberOrString = z.union([z.number(), z.string()]);

const customsSchema = z.object({
  country_of_origin: z.string().nullish(),
  hs_code: z.string().nullish(),
  medium: z.string().nullish(),
  temporary_admission: z.boolean().nullish(),
  merchant_product_id: z.string().nullish(),
  manufacturer_product_id: z.string().nullish(),
  manufacturer_product_id_standardized: z.boolean().nullish(),
  eu_exempt_category: z.boolean().nullish(),
});

export const componentSchema = z.object({
  customs: customsSchema.nullish(),
  details: z
    .object({
      creation_date: z.string().nullish(),
      creator: z.string().nullish(),
      notes: z.string().nullish(),
      title: z.string().nullish(),
    })
    .nullish(),
  internal_reference: z.string().nullish(),
  public_reference: z.string().nullish(),
  type: objectComponentsSchema,
  value: zodNumberOrString,
  value_currency: supportedCurrencySchema.nullish(),
});

export const artaObjectSchema = z.object({
  id: numId.nullish(),
  internal_reference: z.string().nullish(),
  current_packing: z.array(packingSubTypeSchema).nullish(),
  customs: customsSchema.nullish(),
  details: detailsSchema.nullish(),
  height: zodNumberOrString,
  width: zodNumberOrString,
  weight: zodNumberOrString.nullish(),
  value: zodNumberOrString,
  depth: zodNumberOrString.nullish(),
  images: z.array(z.string()).nullish(),
  public_reference: z.string().nullish(),
  subtype: objectSubTypeSchema,
  type: z.string().nullish(),
  unit_of_measurement: z.string().nullish(),
  weight_unit: z.string().nullish(),
  value_currency: supportedCurrencySchema,
  components: z.array(componentSchema).nullish(),
});

export const artaLocationSchema = z.object({
  access_restrictions: z.array(accessRetrictionSchema).nullish(),
  address_line_1: z.string().nullish(),
  address_line_2: z.string().nullish(),
  address_line_3: z.string().nullish(),
  city: z.string().nullish(),
  region: z.string().nullish(),
  postal_code: z.string().nullish(),
  country: z.string(),
  title: z.string().nullish(),
  location_type: locationTypeSchema.nullish(),
  contacts: z.array(contactSchema).nullish(),
  estimated_country: z.string().optional(),
  estimated_region: z.string().optional(),
  estimated_city: z.string().optional(),
});

export const disqualificationSchema = z.object({
  quote_types: z.array(quoteTypeSchema),
  reason: z.string().nullish(),
  reason_code: disqualificationResonSchema,
});

export const artaTrackingServiceSubSubTypeSchema = z.string();

const artaTrackingServiceTypeSchema = z.enum([
  'transport',
  'location',
  'handling',
  'packing',
  'storage',
  'administration',
  'taxes_duties_fees',
  'security',
  'equipment',
]);

const artaTrackingServiceSubTypeSchema = z.enum([
  'specialized',
  'consolidated',
  'freight',
  'parcel',
  'collection',
  'delivery',
  'location',
  'unpacking',
  'condition',
  'installation',
  'deinstallation',
  'debris_disposal',
  'site_visit',
  'handling',
  'packing',
  'packing_materials',
  'receive_release',
  'warehouse',
  'customs',
  'coi',
  'administration',
  'taxes_duties',
  'fees',
  'security',
  'equipment',
]);

export const insurancePolicySchema = z.object({
  amount: z.number(),
  amount_currency: supportedCurrencySchema,
  id: z.string(),
  insured_value: z.number(),
  insured_value_currency: supportedCurrencySchema,
});

export const artaServiceSchema = z.object({
  amount: z.number(),
  amount_currency: supportedCurrencySchema,
  is_requested: z.boolean().optional(),
  is_required: z.boolean().optional(),
  name: z.string(),
  sub_subtype: artaTrackingServiceSubSubTypeSchema,
  subtype: artaTrackingServiceSubTypeSchema,
  type: artaTrackingServiceTypeSchema,
  included_services: z.array(z.any()),
});

export const artaServiceWithMetadata = artaServiceSchema.extend({
  metadata: z.record(z.unknown()),
});

export const quoteSchema = z.object({
  id: z.number(),
  included_services: z.array(artaServiceWithMetadata),
  included_insurance_policy: insurancePolicySchema.nullish(),
  optional_services: z.array(artaServiceSchema),
  quote_type: quoteTypeSchema,
  status: z.string(),
  total: z.number(),
  total_currency: supportedCurrencySchema,
});

export const tagSchema = datedSchema.extend({
  id: z.string().uuid(),
  created_by: z.number().nullish(),
  description: z.string().nullish(),
  name: z.string(),
  updated_by: z.number().nullish(),
  color: z.string(),
  is_active: z.boolean(),
});

export const requestListItemSchema = datedSchema.extend({
  id: z.string().uuid(),
  bookable: z.object({
    missing: z.array(z.string()),
    ready: z.boolean(),
  }),
  customs_end_use: customsEndUseSchema,
  customs_process: customsProcessSchema,
  destination: artaLocationSchema,
  hosted_session_id: z.number().nullable(),
  insurance: insuranceSchema.nullable(),
  internal_reference: z.string().nullable(),
  log_request_id: z.string(),
  object_count: z.number().nullable(),
  origin: artaLocationSchema,
  public_reference: z.string().nullish(),
  quote_types: z.array(quoteTypeSchema),
  quoting_strategy: quotingStrategySchema,
  shortcode: z.string(),
  status: quoteRequestStatusSchema,
  tags: z.array(tagSchema),
});

export const requestSchema = requestListItemSchema.extend({
  currency: supportedCurrencySchema,
  additional_services: z.array(additionalServiceSchema),
  disqualifications: z.array(disqualificationSchema),
  objects: z.array(artaObjectSchema),
  payment_process: paymentProcessSchema,
  preferred_quote_types: z.array(quoteTypeSchema).nullish(),
  preferred_parcel_transport_services: z
    .array(parcelTransportServicesSchema)
    .nullish(),
  shipping_notes: z.string().nullish(),
  quotes: z.array(quoteSchema),
});

export const paymentContextSchema = z.enum(['hosted_checkout', 'invoiced']);

export const paymentSchema = datedSchema.extend({
  id: numId,
  amount: z.number(),
  amount_currency: supportedCurrencySchema,
  context: paymentContextSchema,
  paid_on: z.date(),
});

export const shipmentExceptionStatusSchema = z.enum([
  'in_progress',
  'new',
  'resolved',
]);

export const packageStatusSechema = z.enum([
  'pending',
  'transit',
  'out_for_delivery',
  'delivered',
  'unknown',
  'notfound',
  'undelivered',
  'exception',
  'expired',
]);

export const packageSchema = z.object({
  depth: z.number(),
  eta: z.string().nullish(),
  handle_with_care: z.boolean(),
  height: z.number(),
  id: numId,
  is_sufficiently_packed: z.boolean(),
  objects: z.array(artaObjectSchema),
  packing_materials: z.array(packingSubTypeSchema),
  status: packageStatusSechema.nullish(),
  unit_of_measurement: z.string().nullish(),
  weight: z.number(),
  weight_unit: z.string(),
  width: z.number(),
});

export const shipmentExceptionTypeIdSchema = z.enum([
  'change_of_address_request',
  'customs_information_required',
  'damaged_items',
  'direct_payment_required',
  'held_at_customs',
  'inaccurate_object_details',
  'incorrect_address',
  'label_hold',
  'lost_in_transit',
  'not_ready_for_delivery',
  'not_ready_for_release',
  'other',
  'prepayment_required',
  'requested_hold_to_collect',
  'requested_hold_to_deliver',
  'wrong_item',
]);

export const shipmentExceptionSchema = datedSchema.extend({
  exception_type_label: z.string().nullish(),
  hold_until: z.string().nullish(),
  id: z.string().uuid(),
  object_id: z.number().nullish(),
  package_id: z.number().nullish(),
  resolution: z.string().nullish(),
  shipment_id: z.string().uuid().nullish(),
  source: z.string(),
  status: shipmentExceptionStatusSchema,
  type: shipmentExceptionTypeIdSchema,
  user_notes: z.array(z.string()).nullish(),
});

export const shipmentScheduleSchema = z.object({
  delivery_end: z.date().nullish(),
  delivery_start: z.date().nullish(),
  delivery_window_modifier: z.string(),
  pickup_end: z.date().nullish(),
  pickup_start: z.date().nullish(),
  pickup_window_modifier: z.string(),
});

export const shipmentTrackingSchema = z.object({
  carrier_name: z.string(),
  label_url: z.string().nullish(),
  label_format_urls: z
    .object({
      pdf_4_x_6: z.string().nullish(),
      pdf_a4: z.string().nullish(),
      pdf_a4_half_page: z.string().nullish(),
      pdf_letter: z.string().nullish(),
      pdf_letter_half_page: z.string().nullish(),
      png_4_x_6: z.string().nullish(),
      zpl_12dpmm: z.string().nullish(),
      zpl_8dpmm: z.string().nullish(),
    })
    .nullable(),
  package_id: z.number(),
  tracking_number: z.string(),
  url: z.string(),
});

export const eeiFormStatusSchema = z.enum([
  'pending',
  'cleared',
  'approved',
  'rejected',
  'submitted',
]);

export const shipmentStatusSchema = z.enum([
  'pending',
  'confirmed',
  'collected',
  'in_transit',
  'completed',
  'cancelled',
]);

export const shipmentSchema = datedSchema.extend({
  id: z.string().uuid(),
  customs_end_use: customsEndUseSchema.nullish(),
  customs_process: customsProcessSchema.nullish(),
  destination: artaLocationSchema,
  eei_form_status: eeiFormStatusSchema.nullish(),
  eei_form_url: z.string().nullish(),
  emissions: z.number().nullish(),
  emissions_unit: z.string().nullish(),
  exceptions: z.array(shipmentExceptionSchema).nullish(),
  hosted_session_id: z.number().nullish(),
  insurance_policy: insurancePolicySchema.nullish(),
  internal_reference: z.string().nullish(),
  log_request_id: z.string().nullish(),
  object_count: z.number(),
  origin: artaLocationSchema,
  package_count: z.number(),
  packages: z.array(packageSchema).nullish(),
  payment_process: paymentProcessSchema.nullish(),
  public_reference: z.string().nullish(),
  quote_type: quoteTypeSchema,
  schedule: shipmentScheduleSchema.nullish(),
  services: z.array(artaServiceWithMetadata).nullish(),
  shipping_notes: z.string().nullish(),
  shortcode: z.string(),
  status: shipmentStatusSchema,
  total: z.number(),
  tags: z.array(tagSchema),
  total_currency: supportedCurrencySchema,
  url: z.string().nullish(),
  tracking: z.array(shipmentTrackingSchema).nullish(),
});

export const attatchmentSchema = datedSchema.extend({
  id: numId,
  upload_id: numId,
  request_id: z.string().nullish(),
  shipment_id: z.string().nullish(),
});

export const emailNotificationIdSchema = z.enum([
  'booking',
  'cancelled',
  'collected',
  'collection',
  'complete',
  'custom_quoted_dashboard',
  'in_transit',
  'invoice',
  'self_ship_label',
  'payment',
  'scheduling',
  'eei',
]);

export const recipientSchema = z.enum(['payer', 'origin', 'destination']);

export const emailRuleSchema = datedSchema.extend({
  id: numId,
  email_notification_id: emailNotificationIdSchema,
  recipients: z.array(recipientSchema),
});

export const emailSubscriptionSchema = datedSchema.extend({
  id: numId,
  email_notification_ids: z.array(emailNotificationIdSchema),
  email_address: z.string(),
  name: z.string().nullish(),
});

export const hostedSessionSchema = datedSchema.extend({
  id: numId,
  additional_services: z.array(additionalServiceSchema).nullish(),
  cancel_url: z.string().nullish(),
  customs_end_use: customsEndUseSchema,
  customs_process: customsProcessSchema,
  destination: artaLocationSchema.nullish(),
  insurance: insuranceSchema.nullish(),
  internal_reference: z.string().nullish(),
  objects: z.array(artaObjectSchema),
  origin: artaLocationSchema,
  preferred_parcel_transport_services: z
    .array(parcelTransportServicesSchema)
    .nullish(),
  preferred_quote_types: z.array(quoteTypeSchema).nullish(),
  public_reference: z.string().nullish(),
  shipping_notes: z.string().nullish(),
  success_url: z.string().nullish(),
  payment_process: paymentProcessSchema,
  private_token: z.string(),
  shortcode: z.string(),
  status: quoteRequestStatusSchema,
  url: z.string().nullish(),
  type: z.enum(['booking', 'inbound_booking']).nullish(),
  can_user_confirm_object_dimensions: z.boolean().nullish(),
  public_instructions_object_details: z.string().nullish(),
  public_instructions_location_quotes: z.string().nullish(),
  public_instructions_payment: z.string().nullish(),
  public_instructions_booking_review: z.string().nullish(),
  public_instructions_confirmation: z.string().nullish(),
  quoting_strategy: quotingStrategySchema,
});

export const inboundObject = artaObjectSchema.extend({
  height: artaObjectSchema.shape.height.nullish(),
  width: artaObjectSchema.shape.width.nullish(),
});

export const inboundHostedSessionSchema = hostedSessionSchema.extend({
  origin: artaLocationSchema.nullish(),
  destination: artaLocationSchema,
  objects: z.array(inboundObject),
});

const currencyNumericField = z
  .string()
  .refine((value) => /^\\d+(\\.\\d{1,2})?$/.test(value ?? ''))
  .or(z.number().nonnegative().multipleOf(0.01));

export const importCostEstimateObject = z.object({
  value: currencyNumericField,
  quantity: z.number().nonnegative().nullish(),
  value_currency: supportedCurrencySchema.nullish(),
  hs_code: z.string(),
  reference: z.string().nullish(),
  country_of_origin: z.string().nullish(),
});

const importCostEstimateLineItem = z.object({
  description: z.string(),
  subtype: z.string(),
  type: z.string(),
  amount: currencyNumericField,
});

export const importCostEstimate = datedSchema.extend({
  id: z.string().uuid(),
  currency: supportedCurrencySchema,
  destination: z.object({
    city: z.string().nullish(),
    country: z.string(),
    postal_code: z.string().nullish(),
    region: z.string().nullish(),
  }),
  end_use: z.string().nullish(),
  origin: z.object({
    country: z.string(),
  }),
  quote_id: z.string().uuid().nullish(),
  reference: z.string().nullish(),
  shortcode: z.string(),
  status: z.enum(['failed', 'success']),
  transport: z.object({
    service_level: z.string(),
    amount: currencyNumericField,
    amount_currency: z.string().nullish(),
  }),
  objects: z.array(importCostEstimateObject),
  estimate: z.object({
    line_items: z.array(importCostEstimateLineItem),
    summary: z.object({
      ddp_service_fees: currencyNumericField,
      fees: currencyNumericField,
      duties: currencyNumericField,
      taxes: currencyNumericField,
    }),
  }),
});

export const invoicePaymentSchema = datedSchema.extend({
  id: numId,
  amount: z.number(),
  amount_currency: supportedCurrencySchema,
  credit_id: z.string().nullish(),
  invoice_id: z.string().nullish(),
  paid_on: z.date(),
  payment_id: z.string().nullish(),
  shipment_id: z.string().nullish(),
});

export const invoiceSchema = datedSchema.extend({
  id: numId,
  amount_owed: z.number(),
  amount_owed_currency: supportedCurrencySchema,
  amount_paid: z.number(),
  amount_paid_currency: supportedCurrencySchema,
  issued_on: z.date().nullish(),
  shipment_id: z.string().nullish(),
  status: z.string(),
  updated_at: z.date(),
  invoice_url: z.string().nullish(),
});

export const logSchema = datedSchema.extend({
  id: numId,
  api_key_id: numId,
  arta_version: z.string(),
  end_at: z.date(),
  method: z.string(),
  path: z.string(),
  query_params: z.string(),
  request_body: z.string().nullish(),
  request_id: z.string(),
  response_body: z.string().nullish(),
  start_at: z.date(),
  status: z.number(),
});

export const organizationSchema = datedSchema.extend({
  api_version: z.string(),
  id: numId,
  name: z.string(),
  billing_terms: z.string().nullish(),
  company_name: z.string().nullish(),
  display_name: z.string().nullish(),
  shortcode: z.string().nullish(),
  status: z.string().nullish(),
  stripe_customer_id: z.string().nullish(),
});

export const carrierSchema = z.object({
  code: z.string(),
  name: z.string(),
  phone_number: z.string(),
  url: z.string(),
});

export const trackingEventSchema = z.object({
  date: z.date(),
  location: z.string(),
  summary: z.string(),
});

export const trackingSchema = z.object({
  carrier: carrierSchema,
  events: z.array(trackingEventSchema),
  status: z.string(),
  tracking_number: z.string(),
});

export const documentTypeSchema = z.enum([
  'bill_of_lading',
  'certificate_of_insurance',
  'certificate_of_insurance_template',
  'condition_report',
  'condition_check',
  'image',
  'instructions',
  'airway_bill',
  'commercial_invoice',
  'power_of_attorney',
  'proof_of_export',
  'proof_of_delivery',
  'quote',
  'shipping_label',
  'other',
]);

export const mimeTypeSchema = z.enum([
  'application/pdf',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/jpeg',
  'image/png',
  'text/csv',
  'video/mp4',
  'video/quicktime',
  'application/msword',
]);

export const uploadSchema = datedSchema.extend({
  id: numId,
  document_type: documentTypeSchema,
  document_type_label: z.string().nullish(),
  download_url: z.string().nullish(),
  file_name: z.string(),
  mime_type: mimeTypeSchema,
  size: z.number(),
  status: z.string(),
  presigned_url: z.string(),
});

export const webhookResourceTypeSchema = z.enum([
  'ping',
  'request',
  'shipment',
]);
export const webhookDeliveryStatusSchema = z.enum(['delivered', 'failed']);

export const webhookDeliveryTypeSchema = z.enum([
  'request.created',
  'request.status.updated',
  'shipment.created',
  'shipment.eei_form_status.updated',
  'shipment.schedule.updated',
  'shipment.status.updated',
  'shipment.tracking.updated',
  'ping',
]);

export const webhookDeliverySchema = datedSchema.extend({
  id: z.string().uuid(),
  resource_id: numId,
  resource_type: webhookResourceTypeSchema,
  response_status_code: z.number(),
  status: webhookDeliveryStatusSchema,
  type: webhookDeliveryTypeSchema,
  webhook_id: numId,
  webhook_url: z.string(),
  next_retry: z.string().nullish(),
  request_body: z.string().nullish(),
  response_body: z.string().nullish(),
});

export const webhookSchema = datedSchema.extend({
  id: numId,
  name: z.string(),
  url: z.string(),
});

export const addressVerificationStatusSchema = z.enum([
  'success',
  'partial',
  'failed',
]);

export const addressVerificationMatchLevelSchema = z.enum([
  'delivery_point',
  'premise',
  'thoroughfare',
  'locality',
  'administrative_area',
  'none',
]);

export const addressVerificationInputSchema = z.object({
  address_line_1: z.string(),
  address_line_2: z.string().nullable(),
  address_line_3: z.string().nullable(),
  city: z.string().nullable(),
  region: z.string().nullable(),
  postal_code: z.string().nullable(),
  country: z.string(),
});

export const addressVerificationRecommendationSchema = z.object({
  address_line_1: z.string().nullable(),
  address_line_2: z.string().nullable(),
  address_line_3: z.string().nullable(),
  city: z.string().nullable(),
  region: z.string().nullable(),
  postal_code: z.string().nullable(),
  country: z.string().nullable(),
  latitude: z.number().nullable(),
  longitude: z.number().nullable(),
  is_residential: z.boolean().nullable(),
});

export const addressVerificationSchema = datedSchema.extend({
  id: z.string().uuid(),
  shortcode: z.string(),
  status: addressVerificationStatusSchema,
  match_level: addressVerificationMatchLevelSchema,
  reference: z.string().nullable(),
  input: addressVerificationInputSchema,
  recommendation: addressVerificationRecommendationSchema,
});

export const selfShipCollectionStatusSchema = z.enum([
  'scheduled',
  'closed',
  'cancelled',
  'incomplete',
]);

export const selfShipCollectionPackageLocationSchema = z.enum([
  'front',
  'none',
  'rear',
  'side',
]);

export const selfShipCollectionCarrierSchema = z.enum(['fedex']);

export const selfShipCollectionServiceCodeSchema = z.enum([
  'express',
  'ground',
]);

export const selfShipCollectionRouteSchema = z.enum([
  'domestic',
  'international',
]);

export const selfShipCollectionContactSchema = z.object({
  name: z.string(),
  phone_number: z.string(),
  email_address: z.string(),
});

export const selfShipCollectionLocationSchema = z.object({
  address_line_1: z.string(),
  address_line_2: z.string().nullable(),
  city: z.string(),
  region: z.string(),
  postal_code: z.string(),
  country: z.string(),
  close_time: z.string(),
  package_location: selfShipCollectionPackageLocationSchema,
  contact: selfShipCollectionContactSchema,
});

export const selfShipCollectionServiceSchema = z.object({
  carrier: selfShipCollectionCarrierSchema,
  code: selfShipCollectionServiceCodeSchema,
  route: selfShipCollectionRouteSchema,
});

export const selfShipCollectionSchema = datedSchema.extend({
  id: z.string().uuid(),
  status: selfShipCollectionStatusSchema,
  shortcode: z.string(),
  closed_at: z.string().nullable(),
  collection_date: z.string(),
  collection_time: z.string(),
  location: selfShipCollectionLocationSchema,
  service: selfShipCollectionServiceSchema,
});

export const selfShipCollectionAvailabilitySchema = z.object({
  collection_date: z.string(),
  collection_times: z.array(z.string()),
  residential_available: z.boolean(),
});

export const selfShipCollectionAvailabilityCheckLocationSchema = z.object({
  address_line_1: z.string(),
  address_line_2: z.string().nullable(),
  city: z.string(),
  region: z.string(),
  postal_code: z.string(),
  country: z.string(),
  close_time: z.string(),
});

export const selfShipCollectionAvailabilityCheckSchema = z.object({
  location: selfShipCollectionAvailabilityCheckLocationSchema,
  service: selfShipCollectionServiceSchema,
  collection_date: z.string(),
  availabilities: z.array(selfShipCollectionAvailabilitySchema),
});
