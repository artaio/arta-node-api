export type Tag = {
  updated_at: Date;
  created_at: Date;
  id: string;
  created_by?: (number | null) | undefined;
  description?: (string | null) | undefined;
  name: string;
  updated_by?: (number | null) | undefined;
  color: string;
  is_active: boolean;
};
export type Attachment = {
  updated_at: Date;
  created_at: Date;
  id: number;
  upload_id: number;
  request_id?: (string | null) | undefined;
  shipment_id?: (string | null) | undefined;
};
export type QuoteRequest = {
  updated_at: Date;
  created_at: Date;
  id: string;
  bookable: {
    missing: string[];
    ready: boolean;
  };
  customs_end_use: 'for_resale' | 'not_for_resale';
  customs_process: 'ddu' | 'ddp' | 'ddp_optional';
  destination: {
    access_restrictions?:
      | (
          | (
              | 'elevator_only'
              | 'freight_elevator'
              | 'loading_dock'
              | 'loading_dock_low'
              | 'low_clearance'
              | 'non_paved'
              | 'stairs_only'
              | 'steep_gradient'
            )[]
          | null
        )
      | undefined;
    address_line_1?: (string | null) | undefined;
    address_line_2?: (string | null) | undefined;
    address_line_3?: (string | null) | undefined;
    city?: (string | null) | undefined;
    region?: (string | null) | undefined;
    postal_code?: (string | null) | undefined;
    country: string;
    title?: (string | null) | undefined;
    location_type?: (('commercial' | 'residential') | null) | undefined;
    contacts?:
      | (
          | {
              name: string;
              email_address?: (string | null) | undefined;
              phone_number?: (string | null) | undefined;
            }[]
          | null
        )
      | undefined;
    estimated_country?: string | undefined;
    estimated_region?: string | undefined;
    estimated_city?: string | undefined;
  };
  hosted_session_id: number | null;
  insurance: ('arta_transit_insurance' | 'no_arta_insurance') | null;
  internal_reference: string | null;
  log_request_id: string;
  object_count: number | null;
  origin: {
    access_restrictions?:
      | (
          | (
              | 'elevator_only'
              | 'freight_elevator'
              | 'loading_dock'
              | 'loading_dock_low'
              | 'low_clearance'
              | 'non_paved'
              | 'stairs_only'
              | 'steep_gradient'
            )[]
          | null
        )
      | undefined;
    address_line_1?: (string | null) | undefined;
    address_line_2?: (string | null) | undefined;
    address_line_3?: (string | null) | undefined;
    city?: (string | null) | undefined;
    region?: (string | null) | undefined;
    postal_code?: (string | null) | undefined;
    country: string;
    title?: (string | null) | undefined;
    location_type?: (('commercial' | 'residential') | null) | undefined;
    contacts?:
      | (
          | {
              name: string;
              email_address?: (string | null) | undefined;
              phone_number?: (string | null) | undefined;
            }[]
          | null
        )
      | undefined;
    estimated_country?: string | undefined;
    estimated_region?: string | undefined;
    estimated_city?: string | undefined;
  };
  public_reference?: (string | null) | undefined;
  quote_types: ('parcel' | 'premium' | 'select' | 'self_ship')[];
  quoting_strategy: 'all_rates' | 'best_rate' | 'compare_carriers';
  shortcode: string;
  status:
    | 'cancelled'
    | 'closed'
    | 'disqualified'
    | 'expired'
    | 'in_progress'
    | 'pending'
    | 'quoted';
  tags: {
    updated_at: Date;
    created_at: Date;
    id: string;
    created_by?: (number | null) | undefined;
    description?: (string | null) | undefined;
    name: string;
    updated_by?: (number | null) | undefined;
    color: string;
    is_active: boolean;
  }[];
  currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
  additional_services: (
    | 'assembly'
    | 'debris_disposal'
    | 'deinstallation'
    | 'destination_additional_labor'
    | 'destination_building_coi'
    | 'destination_condition_check'
    | 'destination_full_condition_report'
    | 'destination_unpacking'
    | 'double_blind_bols'
    | 'installation'
    | 'origin_building_coi'
    | 'origin_condition_check'
    | 'origin_full_condition_report'
    | 'placement'
    | 'signature_delivery'
    | 'tarmac_supervision'
  )[];
  disqualifications: {
    quote_types: ('parcel' | 'premium' | 'select' | 'self_ship')[];
    reason?: (string | null) | undefined;
    reason_code:
      | 'cannot_be_packed'
      | 'client_timeout_reached'
      | 'external_service_unavailable'
      | 'object_not_supported'
      | 'out_of_network'
      | 'over_size'
      | 'over_value'
      | 'over_volume'
      | 'over_weight'
      | 'requested_service_unavailable'
      | 'too_many_items'
      | 'under_value'
      | 'under_volume'
      | 'under_weight';
  }[];
  objects: {
    id?: (number | null) | undefined;
    internal_reference?: (string | null) | undefined;
    current_packing?:
      | (
          | (
              | 'alcohol_case'
              | 'lay_flat_wine_box'
              | 'blanket'
              | 'wardrobe_box'
              | 'cardboard_box'
              | 'chandelier_box'
              | 'chair_box'
              | 'dinnerware_box'
              | 'fedex_small_box'
              | 'fedex_medium_box'
              | 'fedex_large_box'
              | 'cbin_closed'
              | 'cbin_open'
              | 'ply_box'
              | 'fine_art_econo_crate'
              | 'fine_art_international_crate'
              | 'econo_crate'
              | 'international_econo_crate'
              | 'furniture_crate'
              | 'international_furniture_crate'
              | 'parcel_crate'
              | 'museum_crate'
              | 'international_museum_crate'
              | 'foam_lined_box'
              | 'cavity_box'
              | 'strongbox'
              | 'strongbox_airseapacking'
              | 'double_box'
              | 'double_box_airseapacking'
              | 'travel_frame'
              | 'travel_frame_art'
              | 'travel_frame_other'
              | 'a_frame'
              | 'slat_crate'
              | 'tri_wall_crate'
              | 'lockbox'
              | 'no_packing'
              | 'pallet'
              | 'international_pallet'
              | 'portfolio'
              | 'flat_mailer'
              | 'rug_rolled'
              | 'shadow_box'
              | 'slipcase'
              | 'slipcase_glass_tape'
              | 'poly_cardboard'
              | 'bubble_cardboard'
              | 'garment_bag'
              | 'poly_only'
              | 'dartek_only'
              | 'bubble_only'
              | 'cling_wrap'
              | 'cbin_communal'
              | 'sonotube'
              | 'stabilizing_box'
              | 'shipping_tube_small'
              | 'shipping_tube_large'
            )[]
          | null
        )
      | undefined;
    customs?:
      | ({
          country_of_origin?: (string | null) | undefined;
          hs_code?: (string | null) | undefined;
          medium?: (string | null) | undefined;
          temporary_admission?: (boolean | null) | undefined;
          merchant_product_id?: (string | null) | undefined;
          manufacturer_product_id?: (string | null) | undefined;
          manufacturer_product_id_standardized?: (boolean | null) | undefined;
          eu_exempt_category?: (boolean | null) | undefined;
        } | null)
      | undefined;
    details?:
      | ({
          materials?:
            | (
                | (
                    | 'stone_marble'
                    | 'precious_stones'
                    | 'fiber_synthetic'
                    | 'fabric_natural'
                    | 'taxidermy'
                    | 'carbon_fiber'
                    | 'live_animal'
                    | 'paper'
                    | 'glass'
                    | 'presious_metals'
                    | 'particleboard'
                    | 'styrofoam'
                    | 'wood'
                    | 'photo_film'
                    | 'sand'
                    | 'metal'
                    | 'plexiglass'
                    | 'aquatic_life'
                    | 'canvas'
                    | 'drywall'
                    | 'hard_plastic'
                    | 'vinyl'
                    | 'soft_plastic'
                    | 'leather'
                    | 'rubber'
                    | 'concreate'
                    | 'paint'
                    | 'electronics'
                    | 'fiber_natural'
                    | 'gas'
                    | 'fabric_synthetic'
                    | 'CITES'
                    | 'liquids'
                    | 'salts'
                  )[]
                | null
              )
            | undefined;
          creation_date?: (string | null) | undefined;
          creator?: (string | null) | undefined;
          notes?: (string | null) | undefined;
          title?: (string | null) | undefined;
          is_fragile?: (boolean | null) | undefined;
          is_cites?: (boolean | null) | undefined;
        } | null)
      | undefined;
    height: number | string;
    width: number | string;
    weight?: ((number | string) | null) | undefined;
    value: number | string;
    depth?: ((number | string) | null) | undefined;
    images?: (string[] | null) | undefined;
    public_reference?: (string | null) | undefined;
    subtype:
      | 'accessories'
      | 'antique_arms'
      | 'armoire_dresser'
      | 'armor'
      | 'bedframe'
      | 'beer_barrel'
      | 'beer_bottle'
      | 'beer_case'
      | 'book'
      | 'bookcase_storage'
      | 'bowl'
      | 'bracelet'
      | 'brooch'
      | 'bus'
      | 'camera_electrical'
      | 'candelabra_candlestick'
      | 'car'
      | 'carpet_rug'
      | 'carriage'
      | 'cello'
      | 'ceramic'
      | 'chair'
      | 'chandelier'
      | 'clock'
      | 'clothing'
      | 'coin'
      | 'collectible_apparel'
      | 'comic_book_magazine'
      | 'cufflinks'
      | 'decorative_knife'
      | 'decorative_sword'
      | 'decoy'
      | 'desk_vanity'
      | 'dinnerware'
      | 'document_manuscript'
      | 'drums'
      | 'earrings'
      | 'eyeglasses'
      | 'figurine_doll'
      | 'firearm_weapon'
      | 'flatware'
      | 'floor_lamp'
      | 'floor_lamp_shade'
      | 'folding_screen'
      | 'footwear'
      | 'fossil'
      | 'game_balls'
      | 'glass_sculpture'
      | 'glassware'
      | 'guitar'
      | 'handbag'
      | 'headboard'
      | 'hunting_fishing'
      | 'lighting_fixture'
      | 'limousine'
      | 'media_console'
      | 'medical_equipment'
      | 'memorabilia'
      | 'mineral'
      | 'miniature_model'
      | 'mirror'
      | 'mixed_media_framed'
      | 'mixed_media_framed_glass'
      | 'mixed_media_framed_plexi'
      | 'mixed_media_unframed'
      | 'motorcycle'
      | 'musical_instrument'
      | 'necklace'
      | 'neon'
      | 'neon_sign'
      | 'new_media'
      | 'nightstand'
      | 'object_of_vertu'
      | 'other'
      | 'other_alcohols'
      | 'other_art'
      | 'other_automotive'
      | 'other_collectibles'
      | 'other_decorative_arts'
      | 'other_fashion'
      | 'other_furniture'
      | 'other_jewelry'
      | 'ottoman'
      | 'painting_framed'
      | 'painting_framed_glass'
      | 'painting_framed_plexi'
      | 'painting_unframed'
      | 'pedestal'
      | 'pedestal_case_glass'
      | 'pedestal_case_plexi'
      | 'photograph_framed'
      | 'photograph_framed_glass'
      | 'photograph_framed_plexi'
      | 'photograph_unframed'
      | 'piano'
      | 'pillow'
      | 'plaque'
      | 'porcelain_bowl'
      | 'porcelain_plate'
      | 'poster'
      | 'precious_stones'
      | 'prepacked_box'
      | 'prop'
      | 'record'
      | 'ring'
      | 'sconce'
      | 'sculpture'
      | 'serveware'
      | 'set'
      | 'sidecar'
      | 'snuff_box_cigarette_case'
      | 'sofa_loveseat_chaise'
      | 'spirits_barrel'
      | 'spirits_bottle'
      | 'spirits_case'
      | 'stamp'
      | 'table'
      | 'table_lamp'
      | 'table_lamp_shade'
      | 'tabletop_accessory'
      | 'tapestry'
      | 'taxidermy'
      | 'toy'
      | 'trading_card'
      | 'trailer'
      | 'trophy'
      | 'van'
      | 'vase_vessel'
      | 'violin'
      | 'watch'
      | 'wine_barrel'
      | 'wine_bottle'
      | 'wine_case'
      | 'work_on_paper_framed'
      | 'work_on_paper_framed_glass'
      | 'work_on_paper_framed_plexi'
      | 'work_on_paper_rolled'
      | 'work_on_paper_unframed';
    type?: (string | null) | undefined;
    unit_of_measurement?: (string | null) | undefined;
    weight_unit?: (string | null) | undefined;
    value_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
    components?:
      | (
          | {
              customs?:
                | ({
                    country_of_origin?: (string | null) | undefined;
                    hs_code?: (string | null) | undefined;
                    medium?: (string | null) | undefined;
                    temporary_admission?: (boolean | null) | undefined;
                    merchant_product_id?: (string | null) | undefined;
                    manufacturer_product_id?: (string | null) | undefined;
                    manufacturer_product_id_standardized?:
                      | (boolean | null)
                      | undefined;
                    eu_exempt_category?: (boolean | null) | undefined;
                  } | null)
                | undefined;
              details?:
                | ({
                    creation_date?: (string | null) | undefined;
                    creator?: (string | null) | undefined;
                    notes?: (string | null) | undefined;
                    title?: (string | null) | undefined;
                  } | null)
                | undefined;
              internal_reference?: (string | null) | undefined;
              public_reference?: (string | null) | undefined;
              type:
                | 'accessories'
                | 'antique_arms'
                | 'armoire_dresser'
                | 'armor'
                | 'bedframe'
                | 'beer_barrel'
                | 'beer_bottle'
                | 'beer_case'
                | 'book'
                | 'bookcase_storage'
                | 'bowl'
                | 'bracelet'
                | 'brooch'
                | 'bus'
                | 'camera_electrical'
                | 'candelabra_candlestick'
                | 'car'
                | 'carpet_rug'
                | 'carriage'
                | 'cello'
                | 'ceramic'
                | 'chair'
                | 'chandelier'
                | 'clock'
                | 'clothing'
                | 'coin'
                | 'collectible_apparel'
                | 'comic_book_magazine'
                | 'cufflinks'
                | 'decorative_knife'
                | 'decorative_sword'
                | 'decoy'
                | 'desk_vanity'
                | 'dinnerware'
                | 'document_manuscript'
                | 'drums'
                | 'earrings'
                | 'eyeglasses'
                | 'figurine_doll'
                | 'firearm_weapon'
                | 'flatware'
                | 'floor_lamp'
                | 'floor_lamp_shade'
                | 'folding_screen'
                | 'footwear'
                | 'fossil'
                | 'game_balls'
                | 'glass_sculpture'
                | 'glassware'
                | 'guitar'
                | 'handbag'
                | 'headboard'
                | 'hunting_fishing'
                | 'lighting_fixture'
                | 'limousine'
                | 'media_console'
                | 'medical_equipment'
                | 'memorabilia'
                | 'mineral'
                | 'miniature_model'
                | 'mirror'
                | 'mixed_media_framed'
                | 'mixed_media_framed_glass'
                | 'mixed_media_framed_plexi'
                | 'mixed_media_unframed'
                | 'motorcycle'
                | 'musical_instrument'
                | 'necklace'
                | 'neon'
                | 'neon_sign'
                | 'new_media'
                | 'nightstand'
                | 'object_of_vertu'
                | 'other'
                | 'other_alcohols'
                | 'other_art'
                | 'other_automotive'
                | 'other_collectibles'
                | 'other_decorative_arts'
                | 'other_fashion'
                | 'other_furniture'
                | 'other_jewelry'
                | 'ottoman'
                | 'painting_framed'
                | 'painting_framed_glass'
                | 'painting_framed_plexi'
                | 'painting_unframed'
                | 'pedestal'
                | 'pedestal_case_glass'
                | 'pedestal_case_plexi'
                | 'photograph_framed'
                | 'photograph_framed_glass'
                | 'photograph_framed_plexi'
                | 'photograph_unframed'
                | 'piano'
                | 'pillow'
                | 'plaque'
                | 'porcelain_bowl'
                | 'porcelain_plate'
                | 'poster'
                | 'precious_stones'
                | 'prop'
                | 'record'
                | 'ring'
                | 'sconce'
                | 'sculpture'
                | 'serveware'
                | 'set'
                | 'sidecar'
                | 'snuff_box_cigarette_case'
                | 'sofa_loveseat_chaise'
                | 'spirits_barrel'
                | 'spirits_bottle'
                | 'spirits_case'
                | 'stamp'
                | 'table'
                | 'table_lamp'
                | 'table_lamp_shade'
                | 'tabletop_accessory'
                | 'tapestry'
                | 'taxidermy'
                | 'toy'
                | 'trading_card'
                | 'trailer'
                | 'trophy'
                | 'van'
                | 'vase_vessel'
                | 'violin'
                | 'watch'
                | 'wine_barrel'
                | 'wine_bottle'
                | 'wine_case'
                | 'work_on_paper_framed'
                | 'work_on_paper_framed_glass'
                | 'work_on_paper_framed_plexi'
                | 'work_on_paper_rolled'
                | 'work_on_paper_unframed';
              value: number | string;
              value_currency?:
                | (('CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD') | null)
                | undefined;
            }[]
          | null
        )
      | undefined;
  }[];
  payment_process: 'checkout' | 'checkout_direct' | 'invoicing';
  preferred_quote_types?:
    | (('parcel' | 'premium' | 'select' | 'self_ship')[] | null)
    | undefined;
  preferred_parcel_transport_services?:
    | (
        | (
            | 'economy'
            | 'economy_freight'
            | 'ground'
            | 'next_day_air'
            | 'priority'
            | 'priority_freight'
            | 'second_day_air'
            | 'standard'
            | 'three_day'
          )[]
        | null
      )
    | undefined;
  shipping_notes?: (string | null) | undefined;
  quotes: {
    id: number;
    included_services: {
      amount: number;
      amount_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
      is_requested?: boolean | undefined;
      is_required?: boolean | undefined;
      name: string;
      sub_subtype: string;
      subtype:
        | 'specialized'
        | 'consolidated'
        | 'freight'
        | 'parcel'
        | 'collection'
        | 'delivery'
        | 'location'
        | 'unpacking'
        | 'condition'
        | 'installation'
        | 'deinstallation'
        | 'debris_disposal'
        | 'site_visit'
        | 'handling'
        | 'packing'
        | 'packing_materials'
        | 'receive_release'
        | 'warehouse'
        | 'customs'
        | 'coi'
        | 'administration'
        | 'taxes_duties'
        | 'fees'
        | 'security'
        | 'equipment';
      type:
        | 'transport'
        | 'location'
        | 'handling'
        | 'packing'
        | 'storage'
        | 'administration'
        | 'taxes_duties_fees'
        | 'security'
        | 'equipment';
      included_services: any[];
      metadata: {
        [x: string]: unknown;
      };
    }[];
    included_insurance_policy?:
      | ({
          amount: number;
          amount_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
          id: string;
          insured_value: number;
          insured_value_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
        } | null)
      | undefined;
    optional_services: {
      amount: number;
      amount_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
      is_requested?: boolean | undefined;
      is_required?: boolean | undefined;
      name: string;
      sub_subtype: string;
      subtype:
        | 'specialized'
        | 'consolidated'
        | 'freight'
        | 'parcel'
        | 'collection'
        | 'delivery'
        | 'location'
        | 'unpacking'
        | 'condition'
        | 'installation'
        | 'deinstallation'
        | 'debris_disposal'
        | 'site_visit'
        | 'handling'
        | 'packing'
        | 'packing_materials'
        | 'receive_release'
        | 'warehouse'
        | 'customs'
        | 'coi'
        | 'administration'
        | 'taxes_duties'
        | 'fees'
        | 'security'
        | 'equipment';
      type:
        | 'transport'
        | 'location'
        | 'handling'
        | 'packing'
        | 'storage'
        | 'administration'
        | 'taxes_duties_fees'
        | 'security'
        | 'equipment';
      included_services: any[];
    }[];
    quote_type: 'parcel' | 'premium' | 'select' | 'self_ship';
    status: string;
    total: number;
    total_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
  }[];
};
export type Key = {
  updated_at: Date;
  created_at: Date;
  id: number;
  name: string | null;
  is_testing: boolean;
  token: string;
};
export type Shipment = {
  updated_at: Date;
  created_at: Date;
  id: string;
  customs_end_use?: (('for_resale' | 'not_for_resale') | null) | undefined;
  customs_process?: (('ddu' | 'ddp' | 'ddp_optional') | null) | undefined;
  destination: {
    access_restrictions?:
      | (
          | (
              | 'elevator_only'
              | 'freight_elevator'
              | 'loading_dock'
              | 'loading_dock_low'
              | 'low_clearance'
              | 'non_paved'
              | 'stairs_only'
              | 'steep_gradient'
            )[]
          | null
        )
      | undefined;
    address_line_1?: (string | null) | undefined;
    address_line_2?: (string | null) | undefined;
    address_line_3?: (string | null) | undefined;
    city?: (string | null) | undefined;
    region?: (string | null) | undefined;
    postal_code?: (string | null) | undefined;
    country: string;
    title?: (string | null) | undefined;
    location_type?: (('commercial' | 'residential') | null) | undefined;
    contacts?:
      | (
          | {
              name: string;
              email_address?: (string | null) | undefined;
              phone_number?: (string | null) | undefined;
            }[]
          | null
        )
      | undefined;
    estimated_country?: string | undefined;
    estimated_region?: string | undefined;
    estimated_city?: string | undefined;
  };
  eei_form_status?:
    | (('pending' | 'cleared' | 'approved' | 'rejected' | 'submitted') | null)
    | undefined;
  eei_form_url?: (string | null) | undefined;
  emissions?: (number | null) | undefined;
  emissions_unit?: (string | null) | undefined;
  exceptions?:
    | (
        | {
            updated_at: Date;
            created_at: Date;
            exception_type_label?: (string | null) | undefined;
            hold_until?: (string | null) | undefined;
            id: string;
            object_id?: (number | null) | undefined;
            package_id?: (number | null) | undefined;
            resolution?: (string | null) | undefined;
            shipment_id?: (string | null) | undefined;
            source: string;
            status: 'in_progress' | 'new' | 'resolved';
            type:
              | 'change_of_address_request'
              | 'customs_information_required'
              | 'damaged_items'
              | 'direct_payment_required'
              | 'held_at_customs'
              | 'inaccurate_object_details'
              | 'incorrect_address'
              | 'label_hold'
              | 'lost_in_transit'
              | 'not_ready_for_delivery'
              | 'not_ready_for_release'
              | 'other'
              | 'prepayment_required'
              | 'requested_hold_to_collect'
              | 'requested_hold_to_deliver'
              | 'wrong_item';
            user_notes?: (string[] | null) | undefined;
          }[]
        | null
      )
    | undefined;
  hosted_session_id?: (number | null) | undefined;
  insurance_policy?:
    | ({
        amount: number;
        amount_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
        id: string;
        insured_value: number;
        insured_value_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
      } | null)
    | undefined;
  internal_reference?: (string | null) | undefined;
  log_request_id?: (string | null) | undefined;
  object_count: number;
  origin: {
    access_restrictions?:
      | (
          | (
              | 'elevator_only'
              | 'freight_elevator'
              | 'loading_dock'
              | 'loading_dock_low'
              | 'low_clearance'
              | 'non_paved'
              | 'stairs_only'
              | 'steep_gradient'
            )[]
          | null
        )
      | undefined;
    address_line_1?: (string | null) | undefined;
    address_line_2?: (string | null) | undefined;
    address_line_3?: (string | null) | undefined;
    city?: (string | null) | undefined;
    region?: (string | null) | undefined;
    postal_code?: (string | null) | undefined;
    country: string;
    title?: (string | null) | undefined;
    location_type?: (('commercial' | 'residential') | null) | undefined;
    contacts?:
      | (
          | {
              name: string;
              email_address?: (string | null) | undefined;
              phone_number?: (string | null) | undefined;
            }[]
          | null
        )
      | undefined;
    estimated_country?: string | undefined;
    estimated_region?: string | undefined;
    estimated_city?: string | undefined;
  };
  package_count: number;
  packages?:
    | (
        | {
            depth: number;
            eta?: (string | null) | undefined;
            handle_with_care: boolean;
            height: number;
            id: number;
            is_sufficiently_packed: boolean;
            objects: {
              id?: (number | null) | undefined;
              internal_reference?: (string | null) | undefined;
              current_packing?:
                | (
                    | (
                        | 'alcohol_case'
                        | 'lay_flat_wine_box'
                        | 'blanket'
                        | 'wardrobe_box'
                        | 'cardboard_box'
                        | 'chandelier_box'
                        | 'chair_box'
                        | 'dinnerware_box'
                        | 'fedex_small_box'
                        | 'fedex_medium_box'
                        | 'fedex_large_box'
                        | 'cbin_closed'
                        | 'cbin_open'
                        | 'ply_box'
                        | 'fine_art_econo_crate'
                        | 'fine_art_international_crate'
                        | 'econo_crate'
                        | 'international_econo_crate'
                        | 'furniture_crate'
                        | 'international_furniture_crate'
                        | 'parcel_crate'
                        | 'museum_crate'
                        | 'international_museum_crate'
                        | 'foam_lined_box'
                        | 'cavity_box'
                        | 'strongbox'
                        | 'strongbox_airseapacking'
                        | 'double_box'
                        | 'double_box_airseapacking'
                        | 'travel_frame'
                        | 'travel_frame_art'
                        | 'travel_frame_other'
                        | 'a_frame'
                        | 'slat_crate'
                        | 'tri_wall_crate'
                        | 'lockbox'
                        | 'no_packing'
                        | 'pallet'
                        | 'international_pallet'
                        | 'portfolio'
                        | 'flat_mailer'
                        | 'rug_rolled'
                        | 'shadow_box'
                        | 'slipcase'
                        | 'slipcase_glass_tape'
                        | 'poly_cardboard'
                        | 'bubble_cardboard'
                        | 'garment_bag'
                        | 'poly_only'
                        | 'dartek_only'
                        | 'bubble_only'
                        | 'cling_wrap'
                        | 'cbin_communal'
                        | 'sonotube'
                        | 'stabilizing_box'
                        | 'shipping_tube_small'
                        | 'shipping_tube_large'
                      )[]
                    | null
                  )
                | undefined;
              customs?:
                | ({
                    country_of_origin?: (string | null) | undefined;
                    hs_code?: (string | null) | undefined;
                    medium?: (string | null) | undefined;
                    temporary_admission?: (boolean | null) | undefined;
                    merchant_product_id?: (string | null) | undefined;
                    manufacturer_product_id?: (string | null) | undefined;
                    manufacturer_product_id_standardized?:
                      | (boolean | null)
                      | undefined;
                    eu_exempt_category?: (boolean | null) | undefined;
                  } | null)
                | undefined;
              details?:
                | ({
                    materials?:
                      | (
                          | (
                              | 'stone_marble'
                              | 'precious_stones'
                              | 'fiber_synthetic'
                              | 'fabric_natural'
                              | 'taxidermy'
                              | 'carbon_fiber'
                              | 'live_animal'
                              | 'paper'
                              | 'glass'
                              | 'presious_metals'
                              | 'particleboard'
                              | 'styrofoam'
                              | 'wood'
                              | 'photo_film'
                              | 'sand'
                              | 'metal'
                              | 'plexiglass'
                              | 'aquatic_life'
                              | 'canvas'
                              | 'drywall'
                              | 'hard_plastic'
                              | 'vinyl'
                              | 'soft_plastic'
                              | 'leather'
                              | 'rubber'
                              | 'concreate'
                              | 'paint'
                              | 'electronics'
                              | 'fiber_natural'
                              | 'gas'
                              | 'fabric_synthetic'
                              | 'CITES'
                              | 'liquids'
                              | 'salts'
                            )[]
                          | null
                        )
                      | undefined;
                    creation_date?: (string | null) | undefined;
                    creator?: (string | null) | undefined;
                    notes?: (string | null) | undefined;
                    title?: (string | null) | undefined;
                    is_fragile?: (boolean | null) | undefined;
                    is_cites?: (boolean | null) | undefined;
                  } | null)
                | undefined;
              height: number | string;
              width: number | string;
              weight?: ((number | string) | null) | undefined;
              value: number | string;
              depth?: ((number | string) | null) | undefined;
              images?: (string[] | null) | undefined;
              public_reference?: (string | null) | undefined;
              subtype:
                | 'accessories'
                | 'antique_arms'
                | 'armoire_dresser'
                | 'armor'
                | 'bedframe'
                | 'beer_barrel'
                | 'beer_bottle'
                | 'beer_case'
                | 'book'
                | 'bookcase_storage'
                | 'bowl'
                | 'bracelet'
                | 'brooch'
                | 'bus'
                | 'camera_electrical'
                | 'candelabra_candlestick'
                | 'car'
                | 'carpet_rug'
                | 'carriage'
                | 'cello'
                | 'ceramic'
                | 'chair'
                | 'chandelier'
                | 'clock'
                | 'clothing'
                | 'coin'
                | 'collectible_apparel'
                | 'comic_book_magazine'
                | 'cufflinks'
                | 'decorative_knife'
                | 'decorative_sword'
                | 'decoy'
                | 'desk_vanity'
                | 'dinnerware'
                | 'document_manuscript'
                | 'drums'
                | 'earrings'
                | 'eyeglasses'
                | 'figurine_doll'
                | 'firearm_weapon'
                | 'flatware'
                | 'floor_lamp'
                | 'floor_lamp_shade'
                | 'folding_screen'
                | 'footwear'
                | 'fossil'
                | 'game_balls'
                | 'glass_sculpture'
                | 'glassware'
                | 'guitar'
                | 'handbag'
                | 'headboard'
                | 'hunting_fishing'
                | 'lighting_fixture'
                | 'limousine'
                | 'media_console'
                | 'medical_equipment'
                | 'memorabilia'
                | 'mineral'
                | 'miniature_model'
                | 'mirror'
                | 'mixed_media_framed'
                | 'mixed_media_framed_glass'
                | 'mixed_media_framed_plexi'
                | 'mixed_media_unframed'
                | 'motorcycle'
                | 'musical_instrument'
                | 'necklace'
                | 'neon'
                | 'neon_sign'
                | 'new_media'
                | 'nightstand'
                | 'object_of_vertu'
                | 'other'
                | 'other_alcohols'
                | 'other_art'
                | 'other_automotive'
                | 'other_collectibles'
                | 'other_decorative_arts'
                | 'other_fashion'
                | 'other_furniture'
                | 'other_jewelry'
                | 'ottoman'
                | 'painting_framed'
                | 'painting_framed_glass'
                | 'painting_framed_plexi'
                | 'painting_unframed'
                | 'pedestal'
                | 'pedestal_case_glass'
                | 'pedestal_case_plexi'
                | 'photograph_framed'
                | 'photograph_framed_glass'
                | 'photograph_framed_plexi'
                | 'photograph_unframed'
                | 'piano'
                | 'pillow'
                | 'plaque'
                | 'porcelain_bowl'
                | 'porcelain_plate'
                | 'poster'
                | 'precious_stones'
                | 'prepacked_box'
                | 'prop'
                | 'record'
                | 'ring'
                | 'sconce'
                | 'sculpture'
                | 'serveware'
                | 'set'
                | 'sidecar'
                | 'snuff_box_cigarette_case'
                | 'sofa_loveseat_chaise'
                | 'spirits_barrel'
                | 'spirits_bottle'
                | 'spirits_case'
                | 'stamp'
                | 'table'
                | 'table_lamp'
                | 'table_lamp_shade'
                | 'tabletop_accessory'
                | 'tapestry'
                | 'taxidermy'
                | 'toy'
                | 'trading_card'
                | 'trailer'
                | 'trophy'
                | 'van'
                | 'vase_vessel'
                | 'violin'
                | 'watch'
                | 'wine_barrel'
                | 'wine_bottle'
                | 'wine_case'
                | 'work_on_paper_framed'
                | 'work_on_paper_framed_glass'
                | 'work_on_paper_framed_plexi'
                | 'work_on_paper_rolled'
                | 'work_on_paper_unframed';
              type?: (string | null) | undefined;
              unit_of_measurement?: (string | null) | undefined;
              weight_unit?: (string | null) | undefined;
              value_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
              components?:
                | (
                    | {
                        customs?:
                          | ({
                              country_of_origin?: (string | null) | undefined;
                              hs_code?: (string | null) | undefined;
                              medium?: (string | null) | undefined;
                              temporary_admission?:
                                | (boolean | null)
                                | undefined;
                              merchant_product_id?: (string | null) | undefined;
                              manufacturer_product_id?:
                                | (string | null)
                                | undefined;
                              manufacturer_product_id_standardized?:
                                | (boolean | null)
                                | undefined;
                              eu_exempt_category?: (boolean | null) | undefined;
                            } | null)
                          | undefined;
                        details?:
                          | ({
                              creation_date?: (string | null) | undefined;
                              creator?: (string | null) | undefined;
                              notes?: (string | null) | undefined;
                              title?: (string | null) | undefined;
                            } | null)
                          | undefined;
                        internal_reference?: (string | null) | undefined;
                        public_reference?: (string | null) | undefined;
                        type:
                          | 'accessories'
                          | 'antique_arms'
                          | 'armoire_dresser'
                          | 'armor'
                          | 'bedframe'
                          | 'beer_barrel'
                          | 'beer_bottle'
                          | 'beer_case'
                          | 'book'
                          | 'bookcase_storage'
                          | 'bowl'
                          | 'bracelet'
                          | 'brooch'
                          | 'bus'
                          | 'camera_electrical'
                          | 'candelabra_candlestick'
                          | 'car'
                          | 'carpet_rug'
                          | 'carriage'
                          | 'cello'
                          | 'ceramic'
                          | 'chair'
                          | 'chandelier'
                          | 'clock'
                          | 'clothing'
                          | 'coin'
                          | 'collectible_apparel'
                          | 'comic_book_magazine'
                          | 'cufflinks'
                          | 'decorative_knife'
                          | 'decorative_sword'
                          | 'decoy'
                          | 'desk_vanity'
                          | 'dinnerware'
                          | 'document_manuscript'
                          | 'drums'
                          | 'earrings'
                          | 'eyeglasses'
                          | 'figurine_doll'
                          | 'firearm_weapon'
                          | 'flatware'
                          | 'floor_lamp'
                          | 'floor_lamp_shade'
                          | 'folding_screen'
                          | 'footwear'
                          | 'fossil'
                          | 'game_balls'
                          | 'glass_sculpture'
                          | 'glassware'
                          | 'guitar'
                          | 'handbag'
                          | 'headboard'
                          | 'hunting_fishing'
                          | 'lighting_fixture'
                          | 'limousine'
                          | 'media_console'
                          | 'medical_equipment'
                          | 'memorabilia'
                          | 'mineral'
                          | 'miniature_model'
                          | 'mirror'
                          | 'mixed_media_framed'
                          | 'mixed_media_framed_glass'
                          | 'mixed_media_framed_plexi'
                          | 'mixed_media_unframed'
                          | 'motorcycle'
                          | 'musical_instrument'
                          | 'necklace'
                          | 'neon'
                          | 'neon_sign'
                          | 'new_media'
                          | 'nightstand'
                          | 'object_of_vertu'
                          | 'other'
                          | 'other_alcohols'
                          | 'other_art'
                          | 'other_automotive'
                          | 'other_collectibles'
                          | 'other_decorative_arts'
                          | 'other_fashion'
                          | 'other_furniture'
                          | 'other_jewelry'
                          | 'ottoman'
                          | 'painting_framed'
                          | 'painting_framed_glass'
                          | 'painting_framed_plexi'
                          | 'painting_unframed'
                          | 'pedestal'
                          | 'pedestal_case_glass'
                          | 'pedestal_case_plexi'
                          | 'photograph_framed'
                          | 'photograph_framed_glass'
                          | 'photograph_framed_plexi'
                          | 'photograph_unframed'
                          | 'piano'
                          | 'pillow'
                          | 'plaque'
                          | 'porcelain_bowl'
                          | 'porcelain_plate'
                          | 'poster'
                          | 'precious_stones'
                          | 'prop'
                          | 'record'
                          | 'ring'
                          | 'sconce'
                          | 'sculpture'
                          | 'serveware'
                          | 'set'
                          | 'sidecar'
                          | 'snuff_box_cigarette_case'
                          | 'sofa_loveseat_chaise'
                          | 'spirits_barrel'
                          | 'spirits_bottle'
                          | 'spirits_case'
                          | 'stamp'
                          | 'table'
                          | 'table_lamp'
                          | 'table_lamp_shade'
                          | 'tabletop_accessory'
                          | 'tapestry'
                          | 'taxidermy'
                          | 'toy'
                          | 'trading_card'
                          | 'trailer'
                          | 'trophy'
                          | 'van'
                          | 'vase_vessel'
                          | 'violin'
                          | 'watch'
                          | 'wine_barrel'
                          | 'wine_bottle'
                          | 'wine_case'
                          | 'work_on_paper_framed'
                          | 'work_on_paper_framed_glass'
                          | 'work_on_paper_framed_plexi'
                          | 'work_on_paper_rolled'
                          | 'work_on_paper_unframed';
                        value: number | string;
                        value_currency?:
                          | (
                              | ('CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD')
                              | null
                            )
                          | undefined;
                      }[]
                    | null
                  )
                | undefined;
            }[];
            packing_materials: (
              | 'alcohol_case'
              | 'lay_flat_wine_box'
              | 'blanket'
              | 'wardrobe_box'
              | 'cardboard_box'
              | 'chandelier_box'
              | 'chair_box'
              | 'dinnerware_box'
              | 'fedex_small_box'
              | 'fedex_medium_box'
              | 'fedex_large_box'
              | 'cbin_closed'
              | 'cbin_open'
              | 'ply_box'
              | 'fine_art_econo_crate'
              | 'fine_art_international_crate'
              | 'econo_crate'
              | 'international_econo_crate'
              | 'furniture_crate'
              | 'international_furniture_crate'
              | 'parcel_crate'
              | 'museum_crate'
              | 'international_museum_crate'
              | 'foam_lined_box'
              | 'cavity_box'
              | 'strongbox'
              | 'strongbox_airseapacking'
              | 'double_box'
              | 'double_box_airseapacking'
              | 'travel_frame'
              | 'travel_frame_art'
              | 'travel_frame_other'
              | 'a_frame'
              | 'slat_crate'
              | 'tri_wall_crate'
              | 'lockbox'
              | 'no_packing'
              | 'pallet'
              | 'international_pallet'
              | 'portfolio'
              | 'flat_mailer'
              | 'rug_rolled'
              | 'shadow_box'
              | 'slipcase'
              | 'slipcase_glass_tape'
              | 'poly_cardboard'
              | 'bubble_cardboard'
              | 'garment_bag'
              | 'poly_only'
              | 'dartek_only'
              | 'bubble_only'
              | 'cling_wrap'
              | 'cbin_communal'
              | 'sonotube'
              | 'stabilizing_box'
              | 'shipping_tube_small'
              | 'shipping_tube_large'
            )[];
            status?:
              | (
                  | (
                      | 'pending'
                      | 'transit'
                      | 'out_for_delivery'
                      | 'delivered'
                      | 'unknown'
                      | 'notfound'
                      | 'undelivered'
                      | 'exception'
                      | 'expired'
                    )
                  | null
                )
              | undefined;
            unit_of_measurement?: (string | null) | undefined;
            weight: number;
            weight_unit: string;
            width: number;
          }[]
        | null
      )
    | undefined;
  payment_process?:
    | (('checkout' | 'checkout_direct' | 'invoicing') | null)
    | undefined;
  public_reference?: (string | null) | undefined;
  quote_type: 'parcel' | 'premium' | 'select' | 'self_ship';
  schedule?:
    | ({
        delivery_end?: (Date | null) | undefined;
        delivery_start?: (Date | null) | undefined;
        delivery_window_modifier: string;
        pickup_end?: (Date | null) | undefined;
        pickup_start?: (Date | null) | undefined;
        pickup_window_modifier: string;
      } | null)
    | undefined;
  services?:
    | (
        | {
            amount: number;
            amount_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
            is_requested?: boolean | undefined;
            is_required?: boolean | undefined;
            name: string;
            sub_subtype: string;
            subtype:
              | 'specialized'
              | 'consolidated'
              | 'freight'
              | 'parcel'
              | 'collection'
              | 'delivery'
              | 'location'
              | 'unpacking'
              | 'condition'
              | 'installation'
              | 'deinstallation'
              | 'debris_disposal'
              | 'site_visit'
              | 'handling'
              | 'packing'
              | 'packing_materials'
              | 'receive_release'
              | 'warehouse'
              | 'customs'
              | 'coi'
              | 'administration'
              | 'taxes_duties'
              | 'fees'
              | 'security'
              | 'equipment';
            type:
              | 'transport'
              | 'location'
              | 'handling'
              | 'packing'
              | 'storage'
              | 'administration'
              | 'taxes_duties_fees'
              | 'security'
              | 'equipment';
            included_services: any[];
            metadata: {
              [x: string]: unknown;
            };
          }[]
        | null
      )
    | undefined;
  shipping_notes?: (string | null) | undefined;
  shortcode: string;
  status:
    | 'pending'
    | 'confirmed'
    | 'collected'
    | 'in_transit'
    | 'completed'
    | 'cancelled';
  total: number;
  tags: {
    updated_at: Date;
    created_at: Date;
    id: string;
    created_by?: (number | null) | undefined;
    description?: (string | null) | undefined;
    name: string;
    updated_by?: (number | null) | undefined;
    color: string;
    is_active: boolean;
  }[];
  total_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
  url?: (string | null) | undefined;
  tracking?:
    | (
        | {
            carrier_name: string;
            label_url?: (string | null) | undefined;
            label_format_urls: {
              pdf_4_x_6?: (string | null) | undefined;
              pdf_a4?: (string | null) | undefined;
              pdf_a4_half_page?: (string | null) | undefined;
              pdf_letter?: (string | null) | undefined;
              pdf_letter_half_page?: (string | null) | undefined;
              png_4_x_6?: (string | null) | undefined;
              zpl_12dpmm?: (string | null) | undefined;
              zpl_8dpmm?: (string | null) | undefined;
            } | null;
            package_id: number;
            tracking_number: string;
            url: string;
          }[]
        | null
      )
    | undefined;
};
export type EmailRule = {
  updated_at: Date;
  created_at: Date;
  id: number;
  email_notification_id:
    | 'booking'
    | 'cancelled'
    | 'collected'
    | 'collection'
    | 'complete'
    | 'custom_quoted_dashboard'
    | 'in_transit'
    | 'invoice'
    | 'self_ship_label'
    | 'payment'
    | 'scheduling'
    | 'eei';
  recipients: ('payer' | 'origin' | 'destination')[];
};
export type EmailSubscription = {
  updated_at: Date;
  created_at: Date;
  id: number;
  email_notification_ids: (
    | 'booking'
    | 'cancelled'
    | 'collected'
    | 'collection'
    | 'complete'
    | 'custom_quoted_dashboard'
    | 'in_transit'
    | 'invoice'
    | 'self_ship_label'
    | 'payment'
    | 'scheduling'
    | 'eei'
  )[];
  email_address: string;
  name?: (string | null) | undefined;
};
export type HostedSession = {
  updated_at: Date;
  created_at: Date;
  id: number;
  additional_services?:
    | (
        | (
            | 'assembly'
            | 'debris_disposal'
            | 'deinstallation'
            | 'destination_additional_labor'
            | 'destination_building_coi'
            | 'destination_condition_check'
            | 'destination_full_condition_report'
            | 'destination_unpacking'
            | 'double_blind_bols'
            | 'installation'
            | 'origin_building_coi'
            | 'origin_condition_check'
            | 'origin_full_condition_report'
            | 'placement'
            | 'signature_delivery'
            | 'tarmac_supervision'
          )[]
        | null
      )
    | undefined;
  cancel_url?: (string | null) | undefined;
  customs_end_use: 'for_resale' | 'not_for_resale';
  customs_process: 'ddu' | 'ddp' | 'ddp_optional';
  destination?:
    | ({
        access_restrictions?:
          | (
              | (
                  | 'elevator_only'
                  | 'freight_elevator'
                  | 'loading_dock'
                  | 'loading_dock_low'
                  | 'low_clearance'
                  | 'non_paved'
                  | 'stairs_only'
                  | 'steep_gradient'
                )[]
              | null
            )
          | undefined;
        address_line_1?: (string | null) | undefined;
        address_line_2?: (string | null) | undefined;
        address_line_3?: (string | null) | undefined;
        city?: (string | null) | undefined;
        region?: (string | null) | undefined;
        postal_code?: (string | null) | undefined;
        country: string;
        title?: (string | null) | undefined;
        location_type?: (('commercial' | 'residential') | null) | undefined;
        contacts?:
          | (
              | {
                  name: string;
                  email_address?: (string | null) | undefined;
                  phone_number?: (string | null) | undefined;
                }[]
              | null
            )
          | undefined;
        estimated_country?: string | undefined;
        estimated_region?: string | undefined;
        estimated_city?: string | undefined;
      } | null)
    | undefined;
  insurance?:
    | (('arta_transit_insurance' | 'no_arta_insurance') | null)
    | undefined;
  internal_reference?: (string | null) | undefined;
  objects: {
    id?: (number | null) | undefined;
    internal_reference?: (string | null) | undefined;
    current_packing?:
      | (
          | (
              | 'alcohol_case'
              | 'lay_flat_wine_box'
              | 'blanket'
              | 'wardrobe_box'
              | 'cardboard_box'
              | 'chandelier_box'
              | 'chair_box'
              | 'dinnerware_box'
              | 'fedex_small_box'
              | 'fedex_medium_box'
              | 'fedex_large_box'
              | 'cbin_closed'
              | 'cbin_open'
              | 'ply_box'
              | 'fine_art_econo_crate'
              | 'fine_art_international_crate'
              | 'econo_crate'
              | 'international_econo_crate'
              | 'furniture_crate'
              | 'international_furniture_crate'
              | 'parcel_crate'
              | 'museum_crate'
              | 'international_museum_crate'
              | 'foam_lined_box'
              | 'cavity_box'
              | 'strongbox'
              | 'strongbox_airseapacking'
              | 'double_box'
              | 'double_box_airseapacking'
              | 'travel_frame'
              | 'travel_frame_art'
              | 'travel_frame_other'
              | 'a_frame'
              | 'slat_crate'
              | 'tri_wall_crate'
              | 'lockbox'
              | 'no_packing'
              | 'pallet'
              | 'international_pallet'
              | 'portfolio'
              | 'flat_mailer'
              | 'rug_rolled'
              | 'shadow_box'
              | 'slipcase'
              | 'slipcase_glass_tape'
              | 'poly_cardboard'
              | 'bubble_cardboard'
              | 'garment_bag'
              | 'poly_only'
              | 'dartek_only'
              | 'bubble_only'
              | 'cling_wrap'
              | 'cbin_communal'
              | 'sonotube'
              | 'stabilizing_box'
              | 'shipping_tube_small'
              | 'shipping_tube_large'
            )[]
          | null
        )
      | undefined;
    customs?:
      | ({
          country_of_origin?: (string | null) | undefined;
          hs_code?: (string | null) | undefined;
          medium?: (string | null) | undefined;
          temporary_admission?: (boolean | null) | undefined;
          merchant_product_id?: (string | null) | undefined;
          manufacturer_product_id?: (string | null) | undefined;
          manufacturer_product_id_standardized?: (boolean | null) | undefined;
          eu_exempt_category?: (boolean | null) | undefined;
        } | null)
      | undefined;
    details?:
      | ({
          materials?:
            | (
                | (
                    | 'stone_marble'
                    | 'precious_stones'
                    | 'fiber_synthetic'
                    | 'fabric_natural'
                    | 'taxidermy'
                    | 'carbon_fiber'
                    | 'live_animal'
                    | 'paper'
                    | 'glass'
                    | 'presious_metals'
                    | 'particleboard'
                    | 'styrofoam'
                    | 'wood'
                    | 'photo_film'
                    | 'sand'
                    | 'metal'
                    | 'plexiglass'
                    | 'aquatic_life'
                    | 'canvas'
                    | 'drywall'
                    | 'hard_plastic'
                    | 'vinyl'
                    | 'soft_plastic'
                    | 'leather'
                    | 'rubber'
                    | 'concreate'
                    | 'paint'
                    | 'electronics'
                    | 'fiber_natural'
                    | 'gas'
                    | 'fabric_synthetic'
                    | 'CITES'
                    | 'liquids'
                    | 'salts'
                  )[]
                | null
              )
            | undefined;
          creation_date?: (string | null) | undefined;
          creator?: (string | null) | undefined;
          notes?: (string | null) | undefined;
          title?: (string | null) | undefined;
          is_fragile?: (boolean | null) | undefined;
          is_cites?: (boolean | null) | undefined;
        } | null)
      | undefined;
    height: number | string;
    width: number | string;
    weight?: ((number | string) | null) | undefined;
    value: number | string;
    depth?: ((number | string) | null) | undefined;
    images?: (string[] | null) | undefined;
    public_reference?: (string | null) | undefined;
    subtype:
      | 'accessories'
      | 'antique_arms'
      | 'armoire_dresser'
      | 'armor'
      | 'bedframe'
      | 'beer_barrel'
      | 'beer_bottle'
      | 'beer_case'
      | 'book'
      | 'bookcase_storage'
      | 'bowl'
      | 'bracelet'
      | 'brooch'
      | 'bus'
      | 'camera_electrical'
      | 'candelabra_candlestick'
      | 'car'
      | 'carpet_rug'
      | 'carriage'
      | 'cello'
      | 'ceramic'
      | 'chair'
      | 'chandelier'
      | 'clock'
      | 'clothing'
      | 'coin'
      | 'collectible_apparel'
      | 'comic_book_magazine'
      | 'cufflinks'
      | 'decorative_knife'
      | 'decorative_sword'
      | 'decoy'
      | 'desk_vanity'
      | 'dinnerware'
      | 'document_manuscript'
      | 'drums'
      | 'earrings'
      | 'eyeglasses'
      | 'figurine_doll'
      | 'firearm_weapon'
      | 'flatware'
      | 'floor_lamp'
      | 'floor_lamp_shade'
      | 'folding_screen'
      | 'footwear'
      | 'fossil'
      | 'game_balls'
      | 'glass_sculpture'
      | 'glassware'
      | 'guitar'
      | 'handbag'
      | 'headboard'
      | 'hunting_fishing'
      | 'lighting_fixture'
      | 'limousine'
      | 'media_console'
      | 'medical_equipment'
      | 'memorabilia'
      | 'mineral'
      | 'miniature_model'
      | 'mirror'
      | 'mixed_media_framed'
      | 'mixed_media_framed_glass'
      | 'mixed_media_framed_plexi'
      | 'mixed_media_unframed'
      | 'motorcycle'
      | 'musical_instrument'
      | 'necklace'
      | 'neon'
      | 'neon_sign'
      | 'new_media'
      | 'nightstand'
      | 'object_of_vertu'
      | 'other'
      | 'other_alcohols'
      | 'other_art'
      | 'other_automotive'
      | 'other_collectibles'
      | 'other_decorative_arts'
      | 'other_fashion'
      | 'other_furniture'
      | 'other_jewelry'
      | 'ottoman'
      | 'painting_framed'
      | 'painting_framed_glass'
      | 'painting_framed_plexi'
      | 'painting_unframed'
      | 'pedestal'
      | 'pedestal_case_glass'
      | 'pedestal_case_plexi'
      | 'photograph_framed'
      | 'photograph_framed_glass'
      | 'photograph_framed_plexi'
      | 'photograph_unframed'
      | 'piano'
      | 'pillow'
      | 'plaque'
      | 'porcelain_bowl'
      | 'porcelain_plate'
      | 'poster'
      | 'precious_stones'
      | 'prepacked_box'
      | 'prop'
      | 'record'
      | 'ring'
      | 'sconce'
      | 'sculpture'
      | 'serveware'
      | 'set'
      | 'sidecar'
      | 'snuff_box_cigarette_case'
      | 'sofa_loveseat_chaise'
      | 'spirits_barrel'
      | 'spirits_bottle'
      | 'spirits_case'
      | 'stamp'
      | 'table'
      | 'table_lamp'
      | 'table_lamp_shade'
      | 'tabletop_accessory'
      | 'tapestry'
      | 'taxidermy'
      | 'toy'
      | 'trading_card'
      | 'trailer'
      | 'trophy'
      | 'van'
      | 'vase_vessel'
      | 'violin'
      | 'watch'
      | 'wine_barrel'
      | 'wine_bottle'
      | 'wine_case'
      | 'work_on_paper_framed'
      | 'work_on_paper_framed_glass'
      | 'work_on_paper_framed_plexi'
      | 'work_on_paper_rolled'
      | 'work_on_paper_unframed';
    type?: (string | null) | undefined;
    unit_of_measurement?: (string | null) | undefined;
    weight_unit?: (string | null) | undefined;
    value_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
    components?:
      | (
          | {
              customs?:
                | ({
                    country_of_origin?: (string | null) | undefined;
                    hs_code?: (string | null) | undefined;
                    medium?: (string | null) | undefined;
                    temporary_admission?: (boolean | null) | undefined;
                    merchant_product_id?: (string | null) | undefined;
                    manufacturer_product_id?: (string | null) | undefined;
                    manufacturer_product_id_standardized?:
                      | (boolean | null)
                      | undefined;
                    eu_exempt_category?: (boolean | null) | undefined;
                  } | null)
                | undefined;
              details?:
                | ({
                    creation_date?: (string | null) | undefined;
                    creator?: (string | null) | undefined;
                    notes?: (string | null) | undefined;
                    title?: (string | null) | undefined;
                  } | null)
                | undefined;
              internal_reference?: (string | null) | undefined;
              public_reference?: (string | null) | undefined;
              type:
                | 'accessories'
                | 'antique_arms'
                | 'armoire_dresser'
                | 'armor'
                | 'bedframe'
                | 'beer_barrel'
                | 'beer_bottle'
                | 'beer_case'
                | 'book'
                | 'bookcase_storage'
                | 'bowl'
                | 'bracelet'
                | 'brooch'
                | 'bus'
                | 'camera_electrical'
                | 'candelabra_candlestick'
                | 'car'
                | 'carpet_rug'
                | 'carriage'
                | 'cello'
                | 'ceramic'
                | 'chair'
                | 'chandelier'
                | 'clock'
                | 'clothing'
                | 'coin'
                | 'collectible_apparel'
                | 'comic_book_magazine'
                | 'cufflinks'
                | 'decorative_knife'
                | 'decorative_sword'
                | 'decoy'
                | 'desk_vanity'
                | 'dinnerware'
                | 'document_manuscript'
                | 'drums'
                | 'earrings'
                | 'eyeglasses'
                | 'figurine_doll'
                | 'firearm_weapon'
                | 'flatware'
                | 'floor_lamp'
                | 'floor_lamp_shade'
                | 'folding_screen'
                | 'footwear'
                | 'fossil'
                | 'game_balls'
                | 'glass_sculpture'
                | 'glassware'
                | 'guitar'
                | 'handbag'
                | 'headboard'
                | 'hunting_fishing'
                | 'lighting_fixture'
                | 'limousine'
                | 'media_console'
                | 'medical_equipment'
                | 'memorabilia'
                | 'mineral'
                | 'miniature_model'
                | 'mirror'
                | 'mixed_media_framed'
                | 'mixed_media_framed_glass'
                | 'mixed_media_framed_plexi'
                | 'mixed_media_unframed'
                | 'motorcycle'
                | 'musical_instrument'
                | 'necklace'
                | 'neon'
                | 'neon_sign'
                | 'new_media'
                | 'nightstand'
                | 'object_of_vertu'
                | 'other'
                | 'other_alcohols'
                | 'other_art'
                | 'other_automotive'
                | 'other_collectibles'
                | 'other_decorative_arts'
                | 'other_fashion'
                | 'other_furniture'
                | 'other_jewelry'
                | 'ottoman'
                | 'painting_framed'
                | 'painting_framed_glass'
                | 'painting_framed_plexi'
                | 'painting_unframed'
                | 'pedestal'
                | 'pedestal_case_glass'
                | 'pedestal_case_plexi'
                | 'photograph_framed'
                | 'photograph_framed_glass'
                | 'photograph_framed_plexi'
                | 'photograph_unframed'
                | 'piano'
                | 'pillow'
                | 'plaque'
                | 'porcelain_bowl'
                | 'porcelain_plate'
                | 'poster'
                | 'precious_stones'
                | 'prop'
                | 'record'
                | 'ring'
                | 'sconce'
                | 'sculpture'
                | 'serveware'
                | 'set'
                | 'sidecar'
                | 'snuff_box_cigarette_case'
                | 'sofa_loveseat_chaise'
                | 'spirits_barrel'
                | 'spirits_bottle'
                | 'spirits_case'
                | 'stamp'
                | 'table'
                | 'table_lamp'
                | 'table_lamp_shade'
                | 'tabletop_accessory'
                | 'tapestry'
                | 'taxidermy'
                | 'toy'
                | 'trading_card'
                | 'trailer'
                | 'trophy'
                | 'van'
                | 'vase_vessel'
                | 'violin'
                | 'watch'
                | 'wine_barrel'
                | 'wine_bottle'
                | 'wine_case'
                | 'work_on_paper_framed'
                | 'work_on_paper_framed_glass'
                | 'work_on_paper_framed_plexi'
                | 'work_on_paper_rolled'
                | 'work_on_paper_unframed';
              value: number | string;
              value_currency?:
                | (('CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD') | null)
                | undefined;
            }[]
          | null
        )
      | undefined;
  }[];
  origin: {
    access_restrictions?:
      | (
          | (
              | 'elevator_only'
              | 'freight_elevator'
              | 'loading_dock'
              | 'loading_dock_low'
              | 'low_clearance'
              | 'non_paved'
              | 'stairs_only'
              | 'steep_gradient'
            )[]
          | null
        )
      | undefined;
    address_line_1?: (string | null) | undefined;
    address_line_2?: (string | null) | undefined;
    address_line_3?: (string | null) | undefined;
    city?: (string | null) | undefined;
    region?: (string | null) | undefined;
    postal_code?: (string | null) | undefined;
    country: string;
    title?: (string | null) | undefined;
    location_type?: (('commercial' | 'residential') | null) | undefined;
    contacts?:
      | (
          | {
              name: string;
              email_address?: (string | null) | undefined;
              phone_number?: (string | null) | undefined;
            }[]
          | null
        )
      | undefined;
    estimated_country?: string | undefined;
    estimated_region?: string | undefined;
    estimated_city?: string | undefined;
  };
  preferred_parcel_transport_services?:
    | (
        | (
            | 'economy'
            | 'economy_freight'
            | 'ground'
            | 'next_day_air'
            | 'priority'
            | 'priority_freight'
            | 'second_day_air'
            | 'standard'
            | 'three_day'
          )[]
        | null
      )
    | undefined;
  preferred_quote_types?:
    | (('parcel' | 'premium' | 'select' | 'self_ship')[] | null)
    | undefined;
  public_reference?: (string | null) | undefined;
  shipping_notes?: (string | null) | undefined;
  success_url?: (string | null) | undefined;
  payment_process: 'checkout' | 'checkout_direct' | 'invoicing';
  private_token: string;
  shortcode: string;
  status:
    | 'cancelled'
    | 'closed'
    | 'disqualified'
    | 'expired'
    | 'in_progress'
    | 'pending'
    | 'quoted';
  url?: (string | null) | undefined;
  type?: (('booking' | 'inbound_booking') | null) | undefined;
  can_user_confirm_object_dimensions?: (boolean | null) | undefined;
  public_instructions_object_details?: (string | null) | undefined;
  public_instructions_location_quotes?: (string | null) | undefined;
  public_instructions_payment?: (string | null) | undefined;
  public_instructions_booking_review?: (string | null) | undefined;
  public_instructions_confirmation?: (string | null) | undefined;
  quoting_strategy: 'all_rates' | 'best_rate' | 'compare_carriers';
};
export type ImportCostEstimate = {
  updated_at: Date;
  created_at: Date;
  id: string;
  currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
  destination: {
    city?: (string | null) | undefined;
    country: string;
    postal_code?: (string | null) | undefined;
    region?: (string | null) | undefined;
  };
  end_use?: (string | null) | undefined;
  origin: {
    country: string;
  };
  quote_id?: (string | null) | undefined;
  reference?: (string | null) | undefined;
  shortcode: string;
  status: 'failed' | 'success';
  transport: {
    service_level: string;
    amount: string | number;
    amount_currency?: (string | null) | undefined;
  };
  objects: {
    value: string | number;
    quantity?: (number | null) | undefined;
    value_currency?:
      | (('CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD') | null)
      | undefined;
    hs_code: string;
    reference?: (string | null) | undefined;
    country_of_origin?: (string | null) | undefined;
  }[];
  estimate: {
    line_items: {
      description: string;
      subtype: string;
      type: string;
      amount: string | number;
    }[];
    summary: {
      ddp_service_fees: string | number;
      fees: string | number;
      duties: string | number;
      taxes: string | number;
    };
  };
};
export type InvoicePayment = {
  updated_at: Date;
  created_at: Date;
  id: number;
  amount: number;
  amount_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
  credit_id?: (string | null) | undefined;
  invoice_id?: (string | null) | undefined;
  paid_on: Date;
  payment_id?: (string | null) | undefined;
  shipment_id?: (string | null) | undefined;
};
export type Invoice = {
  updated_at: Date;
  created_at: Date;
  id: number;
  amount_owed: number;
  amount_owed_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
  amount_paid: number;
  amount_paid_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
  issued_on?: (Date | null) | undefined;
  shipment_id?: (string | null) | undefined;
  status: string;
  invoice_url?: (string | null) | undefined;
};
export type Log = {
  updated_at: Date;
  created_at: Date;
  id: number;
  api_key_id: number;
  arta_version: string;
  end_at: Date;
  method: string;
  path: string;
  query_params: string;
  request_body?: (string | null) | undefined;
  request_id: string;
  response_body?: (string | null) | undefined;
  start_at: Date;
  status: number;
};
export type Organization = {
  updated_at: Date;
  created_at: Date;
  api_version: string;
  id: number;
  name: string;
  billing_terms?: (string | null) | undefined;
  company_name?: (string | null) | undefined;
  display_name?: (string | null) | undefined;
  shortcode?: (string | null) | undefined;
  status?: (string | null) | undefined;
  stripe_customer_id?: (string | null) | undefined;
};
export type Payment = {
  updated_at: Date;
  created_at: Date;
  id: number;
  amount: number;
  amount_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
  context: 'hosted_checkout' | 'invoiced';
  paid_on: Date;
};
export type Carrier = {
  code: string;
  name: string;
  phone_number: string;
  url: string;
};
export type TrackingEvent = {
  date: Date;
  location: string;
  summary: string;
};
export type Tracking = {
  carrier: {
    code: string;
    name: string;
    phone_number: string;
    url: string;
  };
  events: {
    date: Date;
    location: string;
    summary: string;
  }[];
  status: string;
  tracking_number: string;
};
export type Upload = {
  updated_at: Date;
  created_at: Date;
  id: number;
  document_type:
    | 'bill_of_lading'
    | 'certificate_of_insurance'
    | 'certificate_of_insurance_template'
    | 'condition_report'
    | 'condition_check'
    | 'image'
    | 'instructions'
    | 'airway_bill'
    | 'commercial_invoice'
    | 'power_of_attorney'
    | 'proof_of_export'
    | 'proof_of_delivery'
    | 'quote'
    | 'shipping_label'
    | 'other';
  document_type_label?: (string | null) | undefined;
  download_url?: (string | null) | undefined;
  file_name: string;
  mime_type:
    | 'application/pdf'
    | 'application/vnd.ms-excel'
    | 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    | 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    | 'image/jpeg'
    | 'image/png'
    | 'text/csv'
    | 'video/mp4'
    | 'video/quicktime'
    | 'application/msword';
  size: number;
  status: string;
  presigned_url: string;
};
export type WebhookDelivery = {
  updated_at: Date;
  created_at: Date;
  id: string;
  resource_id: number;
  resource_type: 'ping' | 'request' | 'shipment';
  response_status_code: number;
  status: 'delivered' | 'failed';
  type:
    | 'request.created'
    | 'request.status.updated'
    | 'shipment.created'
    | 'shipment.eei_form_status.updated'
    | 'shipment.schedule.updated'
    | 'shipment.status.updated'
    | 'shipment.tracking.updated'
    | 'ping';
  webhook_id: number;
  webhook_url: string;
  next_retry?: (string | null) | undefined;
  request_body?: (string | null) | undefined;
  response_body?: (string | null) | undefined;
};
export type Webhook = {
  updated_at: Date;
  created_at: Date;
  id: number;
  name: string;
  url: string;
};
export type ArtaService = {
  amount: number;
  amount_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
  is_requested?: boolean | undefined;
  is_required?: boolean | undefined;
  name: string;
  sub_subtype: string;
  subtype:
    | 'specialized'
    | 'consolidated'
    | 'freight'
    | 'parcel'
    | 'collection'
    | 'delivery'
    | 'location'
    | 'unpacking'
    | 'condition'
    | 'installation'
    | 'deinstallation'
    | 'debris_disposal'
    | 'site_visit'
    | 'handling'
    | 'packing'
    | 'packing_materials'
    | 'receive_release'
    | 'warehouse'
    | 'customs'
    | 'coi'
    | 'administration'
    | 'taxes_duties'
    | 'fees'
    | 'security'
    | 'equipment';
  type:
    | 'transport'
    | 'location'
    | 'handling'
    | 'packing'
    | 'storage'
    | 'administration'
    | 'taxes_duties_fees'
    | 'security'
    | 'equipment';
  included_services: any[];
};
export type Disqualification = {
  quote_types: ('parcel' | 'premium' | 'select' | 'self_ship')[];
  reason?: (string | null) | undefined;
  reason_code:
    | 'cannot_be_packed'
    | 'client_timeout_reached'
    | 'external_service_unavailable'
    | 'object_not_supported'
    | 'out_of_network'
    | 'over_size'
    | 'over_value'
    | 'over_volume'
    | 'over_weight'
    | 'requested_service_unavailable'
    | 'too_many_items'
    | 'under_value'
    | 'under_volume'
    | 'under_weight';
};
export type Detail = {
  materials?:
    | (
        | (
            | 'stone_marble'
            | 'precious_stones'
            | 'fiber_synthetic'
            | 'fabric_natural'
            | 'taxidermy'
            | 'carbon_fiber'
            | 'live_animal'
            | 'paper'
            | 'glass'
            | 'presious_metals'
            | 'particleboard'
            | 'styrofoam'
            | 'wood'
            | 'photo_film'
            | 'sand'
            | 'metal'
            | 'plexiglass'
            | 'aquatic_life'
            | 'canvas'
            | 'drywall'
            | 'hard_plastic'
            | 'vinyl'
            | 'soft_plastic'
            | 'leather'
            | 'rubber'
            | 'concreate'
            | 'paint'
            | 'electronics'
            | 'fiber_natural'
            | 'gas'
            | 'fabric_synthetic'
            | 'CITES'
            | 'liquids'
            | 'salts'
          )[]
        | null
      )
    | undefined;
  creation_date?: (string | null) | undefined;
  creator?: (string | null) | undefined;
  notes?: (string | null) | undefined;
  title?: (string | null) | undefined;
  is_fragile?: (boolean | null) | undefined;
  is_cites?: (boolean | null) | undefined;
};
export type AdditionalService =
  | 'assembly'
  | 'debris_disposal'
  | 'deinstallation'
  | 'destination_additional_labor'
  | 'destination_building_coi'
  | 'destination_condition_check'
  | 'destination_full_condition_report'
  | 'destination_unpacking'
  | 'double_blind_bols'
  | 'installation'
  | 'origin_building_coi'
  | 'origin_condition_check'
  | 'origin_full_condition_report'
  | 'placement'
  | 'signature_delivery'
  | 'tarmac_supervision';
export type SupportedCurrency = 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
export type ArtaLocation = {
  access_restrictions?:
    | (
        | (
            | 'elevator_only'
            | 'freight_elevator'
            | 'loading_dock'
            | 'loading_dock_low'
            | 'low_clearance'
            | 'non_paved'
            | 'stairs_only'
            | 'steep_gradient'
          )[]
        | null
      )
    | undefined;
  address_line_1?: (string | null) | undefined;
  address_line_2?: (string | null) | undefined;
  address_line_3?: (string | null) | undefined;
  city?: (string | null) | undefined;
  region?: (string | null) | undefined;
  postal_code?: (string | null) | undefined;
  country: string;
  title?: (string | null) | undefined;
  location_type?: (('commercial' | 'residential') | null) | undefined;
  contacts?:
    | (
        | {
            name: string;
            email_address?: (string | null) | undefined;
            phone_number?: (string | null) | undefined;
          }[]
        | null
      )
    | undefined;
  estimated_country?: string | undefined;
  estimated_region?: string | undefined;
  estimated_city?: string | undefined;
};
export type Insurance = 'arta_transit_insurance' | 'no_arta_insurance';
export type ArtaObject = {
  id?: (number | null) | undefined;
  internal_reference?: (string | null) | undefined;
  current_packing?:
    | (
        | (
            | 'alcohol_case'
            | 'lay_flat_wine_box'
            | 'blanket'
            | 'wardrobe_box'
            | 'cardboard_box'
            | 'chandelier_box'
            | 'chair_box'
            | 'dinnerware_box'
            | 'fedex_small_box'
            | 'fedex_medium_box'
            | 'fedex_large_box'
            | 'cbin_closed'
            | 'cbin_open'
            | 'ply_box'
            | 'fine_art_econo_crate'
            | 'fine_art_international_crate'
            | 'econo_crate'
            | 'international_econo_crate'
            | 'furniture_crate'
            | 'international_furniture_crate'
            | 'parcel_crate'
            | 'museum_crate'
            | 'international_museum_crate'
            | 'foam_lined_box'
            | 'cavity_box'
            | 'strongbox'
            | 'strongbox_airseapacking'
            | 'double_box'
            | 'double_box_airseapacking'
            | 'travel_frame'
            | 'travel_frame_art'
            | 'travel_frame_other'
            | 'a_frame'
            | 'slat_crate'
            | 'tri_wall_crate'
            | 'lockbox'
            | 'no_packing'
            | 'pallet'
            | 'international_pallet'
            | 'portfolio'
            | 'flat_mailer'
            | 'rug_rolled'
            | 'shadow_box'
            | 'slipcase'
            | 'slipcase_glass_tape'
            | 'poly_cardboard'
            | 'bubble_cardboard'
            | 'garment_bag'
            | 'poly_only'
            | 'dartek_only'
            | 'bubble_only'
            | 'cling_wrap'
            | 'cbin_communal'
            | 'sonotube'
            | 'stabilizing_box'
            | 'shipping_tube_small'
            | 'shipping_tube_large'
          )[]
        | null
      )
    | undefined;
  customs?:
    | ({
        country_of_origin?: (string | null) | undefined;
        hs_code?: (string | null) | undefined;
        medium?: (string | null) | undefined;
        temporary_admission?: (boolean | null) | undefined;
        merchant_product_id?: (string | null) | undefined;
        manufacturer_product_id?: (string | null) | undefined;
        manufacturer_product_id_standardized?: (boolean | null) | undefined;
        eu_exempt_category?: (boolean | null) | undefined;
      } | null)
    | undefined;
  details?:
    | ({
        materials?:
          | (
              | (
                  | 'stone_marble'
                  | 'precious_stones'
                  | 'fiber_synthetic'
                  | 'fabric_natural'
                  | 'taxidermy'
                  | 'carbon_fiber'
                  | 'live_animal'
                  | 'paper'
                  | 'glass'
                  | 'presious_metals'
                  | 'particleboard'
                  | 'styrofoam'
                  | 'wood'
                  | 'photo_film'
                  | 'sand'
                  | 'metal'
                  | 'plexiglass'
                  | 'aquatic_life'
                  | 'canvas'
                  | 'drywall'
                  | 'hard_plastic'
                  | 'vinyl'
                  | 'soft_plastic'
                  | 'leather'
                  | 'rubber'
                  | 'concreate'
                  | 'paint'
                  | 'electronics'
                  | 'fiber_natural'
                  | 'gas'
                  | 'fabric_synthetic'
                  | 'CITES'
                  | 'liquids'
                  | 'salts'
                )[]
              | null
            )
          | undefined;
        creation_date?: (string | null) | undefined;
        creator?: (string | null) | undefined;
        notes?: (string | null) | undefined;
        title?: (string | null) | undefined;
        is_fragile?: (boolean | null) | undefined;
        is_cites?: (boolean | null) | undefined;
      } | null)
    | undefined;
  height: number | string;
  width: number | string;
  weight?: ((number | string) | null) | undefined;
  value: number | string;
  depth?: ((number | string) | null) | undefined;
  images?: (string[] | null) | undefined;
  public_reference?: (string | null) | undefined;
  subtype:
    | 'accessories'
    | 'antique_arms'
    | 'armoire_dresser'
    | 'armor'
    | 'bedframe'
    | 'beer_barrel'
    | 'beer_bottle'
    | 'beer_case'
    | 'book'
    | 'bookcase_storage'
    | 'bowl'
    | 'bracelet'
    | 'brooch'
    | 'bus'
    | 'camera_electrical'
    | 'candelabra_candlestick'
    | 'car'
    | 'carpet_rug'
    | 'carriage'
    | 'cello'
    | 'ceramic'
    | 'chair'
    | 'chandelier'
    | 'clock'
    | 'clothing'
    | 'coin'
    | 'collectible_apparel'
    | 'comic_book_magazine'
    | 'cufflinks'
    | 'decorative_knife'
    | 'decorative_sword'
    | 'decoy'
    | 'desk_vanity'
    | 'dinnerware'
    | 'document_manuscript'
    | 'drums'
    | 'earrings'
    | 'eyeglasses'
    | 'figurine_doll'
    | 'firearm_weapon'
    | 'flatware'
    | 'floor_lamp'
    | 'floor_lamp_shade'
    | 'folding_screen'
    | 'footwear'
    | 'fossil'
    | 'game_balls'
    | 'glass_sculpture'
    | 'glassware'
    | 'guitar'
    | 'handbag'
    | 'headboard'
    | 'hunting_fishing'
    | 'lighting_fixture'
    | 'limousine'
    | 'media_console'
    | 'medical_equipment'
    | 'memorabilia'
    | 'mineral'
    | 'miniature_model'
    | 'mirror'
    | 'mixed_media_framed'
    | 'mixed_media_framed_glass'
    | 'mixed_media_framed_plexi'
    | 'mixed_media_unframed'
    | 'motorcycle'
    | 'musical_instrument'
    | 'necklace'
    | 'neon'
    | 'neon_sign'
    | 'new_media'
    | 'nightstand'
    | 'object_of_vertu'
    | 'other'
    | 'other_alcohols'
    | 'other_art'
    | 'other_automotive'
    | 'other_collectibles'
    | 'other_decorative_arts'
    | 'other_fashion'
    | 'other_furniture'
    | 'other_jewelry'
    | 'ottoman'
    | 'painting_framed'
    | 'painting_framed_glass'
    | 'painting_framed_plexi'
    | 'painting_unframed'
    | 'pedestal'
    | 'pedestal_case_glass'
    | 'pedestal_case_plexi'
    | 'photograph_framed'
    | 'photograph_framed_glass'
    | 'photograph_framed_plexi'
    | 'photograph_unframed'
    | 'piano'
    | 'pillow'
    | 'plaque'
    | 'porcelain_bowl'
    | 'porcelain_plate'
    | 'poster'
    | 'precious_stones'
    | 'prepacked_box'
    | 'prop'
    | 'record'
    | 'ring'
    | 'sconce'
    | 'sculpture'
    | 'serveware'
    | 'set'
    | 'sidecar'
    | 'snuff_box_cigarette_case'
    | 'sofa_loveseat_chaise'
    | 'spirits_barrel'
    | 'spirits_bottle'
    | 'spirits_case'
    | 'stamp'
    | 'table'
    | 'table_lamp'
    | 'table_lamp_shade'
    | 'tabletop_accessory'
    | 'tapestry'
    | 'taxidermy'
    | 'toy'
    | 'trading_card'
    | 'trailer'
    | 'trophy'
    | 'van'
    | 'vase_vessel'
    | 'violin'
    | 'watch'
    | 'wine_barrel'
    | 'wine_bottle'
    | 'wine_case'
    | 'work_on_paper_framed'
    | 'work_on_paper_framed_glass'
    | 'work_on_paper_framed_plexi'
    | 'work_on_paper_rolled'
    | 'work_on_paper_unframed';
  type?: (string | null) | undefined;
  unit_of_measurement?: (string | null) | undefined;
  weight_unit?: (string | null) | undefined;
  value_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
  components?:
    | (
        | {
            customs?:
              | ({
                  country_of_origin?: (string | null) | undefined;
                  hs_code?: (string | null) | undefined;
                  medium?: (string | null) | undefined;
                  temporary_admission?: (boolean | null) | undefined;
                  merchant_product_id?: (string | null) | undefined;
                  manufacturer_product_id?: (string | null) | undefined;
                  manufacturer_product_id_standardized?:
                    | (boolean | null)
                    | undefined;
                  eu_exempt_category?: (boolean | null) | undefined;
                } | null)
              | undefined;
            details?:
              | ({
                  creation_date?: (string | null) | undefined;
                  creator?: (string | null) | undefined;
                  notes?: (string | null) | undefined;
                  title?: (string | null) | undefined;
                } | null)
              | undefined;
            internal_reference?: (string | null) | undefined;
            public_reference?: (string | null) | undefined;
            type:
              | 'accessories'
              | 'antique_arms'
              | 'armoire_dresser'
              | 'armor'
              | 'bedframe'
              | 'beer_barrel'
              | 'beer_bottle'
              | 'beer_case'
              | 'book'
              | 'bookcase_storage'
              | 'bowl'
              | 'bracelet'
              | 'brooch'
              | 'bus'
              | 'camera_electrical'
              | 'candelabra_candlestick'
              | 'car'
              | 'carpet_rug'
              | 'carriage'
              | 'cello'
              | 'ceramic'
              | 'chair'
              | 'chandelier'
              | 'clock'
              | 'clothing'
              | 'coin'
              | 'collectible_apparel'
              | 'comic_book_magazine'
              | 'cufflinks'
              | 'decorative_knife'
              | 'decorative_sword'
              | 'decoy'
              | 'desk_vanity'
              | 'dinnerware'
              | 'document_manuscript'
              | 'drums'
              | 'earrings'
              | 'eyeglasses'
              | 'figurine_doll'
              | 'firearm_weapon'
              | 'flatware'
              | 'floor_lamp'
              | 'floor_lamp_shade'
              | 'folding_screen'
              | 'footwear'
              | 'fossil'
              | 'game_balls'
              | 'glass_sculpture'
              | 'glassware'
              | 'guitar'
              | 'handbag'
              | 'headboard'
              | 'hunting_fishing'
              | 'lighting_fixture'
              | 'limousine'
              | 'media_console'
              | 'medical_equipment'
              | 'memorabilia'
              | 'mineral'
              | 'miniature_model'
              | 'mirror'
              | 'mixed_media_framed'
              | 'mixed_media_framed_glass'
              | 'mixed_media_framed_plexi'
              | 'mixed_media_unframed'
              | 'motorcycle'
              | 'musical_instrument'
              | 'necklace'
              | 'neon'
              | 'neon_sign'
              | 'new_media'
              | 'nightstand'
              | 'object_of_vertu'
              | 'other'
              | 'other_alcohols'
              | 'other_art'
              | 'other_automotive'
              | 'other_collectibles'
              | 'other_decorative_arts'
              | 'other_fashion'
              | 'other_furniture'
              | 'other_jewelry'
              | 'ottoman'
              | 'painting_framed'
              | 'painting_framed_glass'
              | 'painting_framed_plexi'
              | 'painting_unframed'
              | 'pedestal'
              | 'pedestal_case_glass'
              | 'pedestal_case_plexi'
              | 'photograph_framed'
              | 'photograph_framed_glass'
              | 'photograph_framed_plexi'
              | 'photograph_unframed'
              | 'piano'
              | 'pillow'
              | 'plaque'
              | 'porcelain_bowl'
              | 'porcelain_plate'
              | 'poster'
              | 'precious_stones'
              | 'prop'
              | 'record'
              | 'ring'
              | 'sconce'
              | 'sculpture'
              | 'serveware'
              | 'set'
              | 'sidecar'
              | 'snuff_box_cigarette_case'
              | 'sofa_loveseat_chaise'
              | 'spirits_barrel'
              | 'spirits_bottle'
              | 'spirits_case'
              | 'stamp'
              | 'table'
              | 'table_lamp'
              | 'table_lamp_shade'
              | 'tabletop_accessory'
              | 'tapestry'
              | 'taxidermy'
              | 'toy'
              | 'trading_card'
              | 'trailer'
              | 'trophy'
              | 'van'
              | 'vase_vessel'
              | 'violin'
              | 'watch'
              | 'wine_barrel'
              | 'wine_bottle'
              | 'wine_case'
              | 'work_on_paper_framed'
              | 'work_on_paper_framed_glass'
              | 'work_on_paper_framed_plexi'
              | 'work_on_paper_rolled'
              | 'work_on_paper_unframed';
            value: number | string;
            value_currency?:
              | (('CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD') | null)
              | undefined;
          }[]
        | null
      )
    | undefined;
};
export type QuoteType = 'parcel' | 'premium' | 'select' | 'self_ship';
export type Contact = {
  name: string;
  email_address?: (string | null) | undefined;
  phone_number?: (string | null) | undefined;
};
export type ShipmentExceptionStatus = 'in_progress' | 'new' | 'resolved';
export type PackageStatus =
  | 'pending'
  | 'transit'
  | 'out_for_delivery'
  | 'delivered'
  | 'unknown'
  | 'notfound'
  | 'undelivered'
  | 'exception'
  | 'expired';
export type Package = {
  depth: number;
  eta?: (string | null) | undefined;
  handle_with_care: boolean;
  height: number;
  id: number;
  is_sufficiently_packed: boolean;
  objects: {
    id?: (number | null) | undefined;
    internal_reference?: (string | null) | undefined;
    current_packing?:
      | (
          | (
              | 'alcohol_case'
              | 'lay_flat_wine_box'
              | 'blanket'
              | 'wardrobe_box'
              | 'cardboard_box'
              | 'chandelier_box'
              | 'chair_box'
              | 'dinnerware_box'
              | 'fedex_small_box'
              | 'fedex_medium_box'
              | 'fedex_large_box'
              | 'cbin_closed'
              | 'cbin_open'
              | 'ply_box'
              | 'fine_art_econo_crate'
              | 'fine_art_international_crate'
              | 'econo_crate'
              | 'international_econo_crate'
              | 'furniture_crate'
              | 'international_furniture_crate'
              | 'parcel_crate'
              | 'museum_crate'
              | 'international_museum_crate'
              | 'foam_lined_box'
              | 'cavity_box'
              | 'strongbox'
              | 'strongbox_airseapacking'
              | 'double_box'
              | 'double_box_airseapacking'
              | 'travel_frame'
              | 'travel_frame_art'
              | 'travel_frame_other'
              | 'a_frame'
              | 'slat_crate'
              | 'tri_wall_crate'
              | 'lockbox'
              | 'no_packing'
              | 'pallet'
              | 'international_pallet'
              | 'portfolio'
              | 'flat_mailer'
              | 'rug_rolled'
              | 'shadow_box'
              | 'slipcase'
              | 'slipcase_glass_tape'
              | 'poly_cardboard'
              | 'bubble_cardboard'
              | 'garment_bag'
              | 'poly_only'
              | 'dartek_only'
              | 'bubble_only'
              | 'cling_wrap'
              | 'cbin_communal'
              | 'sonotube'
              | 'stabilizing_box'
              | 'shipping_tube_small'
              | 'shipping_tube_large'
            )[]
          | null
        )
      | undefined;
    customs?:
      | ({
          country_of_origin?: (string | null) | undefined;
          hs_code?: (string | null) | undefined;
          medium?: (string | null) | undefined;
          temporary_admission?: (boolean | null) | undefined;
          merchant_product_id?: (string | null) | undefined;
          manufacturer_product_id?: (string | null) | undefined;
          manufacturer_product_id_standardized?: (boolean | null) | undefined;
          eu_exempt_category?: (boolean | null) | undefined;
        } | null)
      | undefined;
    details?:
      | ({
          materials?:
            | (
                | (
                    | 'stone_marble'
                    | 'precious_stones'
                    | 'fiber_synthetic'
                    | 'fabric_natural'
                    | 'taxidermy'
                    | 'carbon_fiber'
                    | 'live_animal'
                    | 'paper'
                    | 'glass'
                    | 'presious_metals'
                    | 'particleboard'
                    | 'styrofoam'
                    | 'wood'
                    | 'photo_film'
                    | 'sand'
                    | 'metal'
                    | 'plexiglass'
                    | 'aquatic_life'
                    | 'canvas'
                    | 'drywall'
                    | 'hard_plastic'
                    | 'vinyl'
                    | 'soft_plastic'
                    | 'leather'
                    | 'rubber'
                    | 'concreate'
                    | 'paint'
                    | 'electronics'
                    | 'fiber_natural'
                    | 'gas'
                    | 'fabric_synthetic'
                    | 'CITES'
                    | 'liquids'
                    | 'salts'
                  )[]
                | null
              )
            | undefined;
          creation_date?: (string | null) | undefined;
          creator?: (string | null) | undefined;
          notes?: (string | null) | undefined;
          title?: (string | null) | undefined;
          is_fragile?: (boolean | null) | undefined;
          is_cites?: (boolean | null) | undefined;
        } | null)
      | undefined;
    height: number | string;
    width: number | string;
    weight?: ((number | string) | null) | undefined;
    value: number | string;
    depth?: ((number | string) | null) | undefined;
    images?: (string[] | null) | undefined;
    public_reference?: (string | null) | undefined;
    subtype:
      | 'accessories'
      | 'antique_arms'
      | 'armoire_dresser'
      | 'armor'
      | 'bedframe'
      | 'beer_barrel'
      | 'beer_bottle'
      | 'beer_case'
      | 'book'
      | 'bookcase_storage'
      | 'bowl'
      | 'bracelet'
      | 'brooch'
      | 'bus'
      | 'camera_electrical'
      | 'candelabra_candlestick'
      | 'car'
      | 'carpet_rug'
      | 'carriage'
      | 'cello'
      | 'ceramic'
      | 'chair'
      | 'chandelier'
      | 'clock'
      | 'clothing'
      | 'coin'
      | 'collectible_apparel'
      | 'comic_book_magazine'
      | 'cufflinks'
      | 'decorative_knife'
      | 'decorative_sword'
      | 'decoy'
      | 'desk_vanity'
      | 'dinnerware'
      | 'document_manuscript'
      | 'drums'
      | 'earrings'
      | 'eyeglasses'
      | 'figurine_doll'
      | 'firearm_weapon'
      | 'flatware'
      | 'floor_lamp'
      | 'floor_lamp_shade'
      | 'folding_screen'
      | 'footwear'
      | 'fossil'
      | 'game_balls'
      | 'glass_sculpture'
      | 'glassware'
      | 'guitar'
      | 'handbag'
      | 'headboard'
      | 'hunting_fishing'
      | 'lighting_fixture'
      | 'limousine'
      | 'media_console'
      | 'medical_equipment'
      | 'memorabilia'
      | 'mineral'
      | 'miniature_model'
      | 'mirror'
      | 'mixed_media_framed'
      | 'mixed_media_framed_glass'
      | 'mixed_media_framed_plexi'
      | 'mixed_media_unframed'
      | 'motorcycle'
      | 'musical_instrument'
      | 'necklace'
      | 'neon'
      | 'neon_sign'
      | 'new_media'
      | 'nightstand'
      | 'object_of_vertu'
      | 'other'
      | 'other_alcohols'
      | 'other_art'
      | 'other_automotive'
      | 'other_collectibles'
      | 'other_decorative_arts'
      | 'other_fashion'
      | 'other_furniture'
      | 'other_jewelry'
      | 'ottoman'
      | 'painting_framed'
      | 'painting_framed_glass'
      | 'painting_framed_plexi'
      | 'painting_unframed'
      | 'pedestal'
      | 'pedestal_case_glass'
      | 'pedestal_case_plexi'
      | 'photograph_framed'
      | 'photograph_framed_glass'
      | 'photograph_framed_plexi'
      | 'photograph_unframed'
      | 'piano'
      | 'pillow'
      | 'plaque'
      | 'porcelain_bowl'
      | 'porcelain_plate'
      | 'poster'
      | 'precious_stones'
      | 'prepacked_box'
      | 'prop'
      | 'record'
      | 'ring'
      | 'sconce'
      | 'sculpture'
      | 'serveware'
      | 'set'
      | 'sidecar'
      | 'snuff_box_cigarette_case'
      | 'sofa_loveseat_chaise'
      | 'spirits_barrel'
      | 'spirits_bottle'
      | 'spirits_case'
      | 'stamp'
      | 'table'
      | 'table_lamp'
      | 'table_lamp_shade'
      | 'tabletop_accessory'
      | 'tapestry'
      | 'taxidermy'
      | 'toy'
      | 'trading_card'
      | 'trailer'
      | 'trophy'
      | 'van'
      | 'vase_vessel'
      | 'violin'
      | 'watch'
      | 'wine_barrel'
      | 'wine_bottle'
      | 'wine_case'
      | 'work_on_paper_framed'
      | 'work_on_paper_framed_glass'
      | 'work_on_paper_framed_plexi'
      | 'work_on_paper_rolled'
      | 'work_on_paper_unframed';
    type?: (string | null) | undefined;
    unit_of_measurement?: (string | null) | undefined;
    weight_unit?: (string | null) | undefined;
    value_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
    components?:
      | (
          | {
              customs?:
                | ({
                    country_of_origin?: (string | null) | undefined;
                    hs_code?: (string | null) | undefined;
                    medium?: (string | null) | undefined;
                    temporary_admission?: (boolean | null) | undefined;
                    merchant_product_id?: (string | null) | undefined;
                    manufacturer_product_id?: (string | null) | undefined;
                    manufacturer_product_id_standardized?:
                      | (boolean | null)
                      | undefined;
                    eu_exempt_category?: (boolean | null) | undefined;
                  } | null)
                | undefined;
              details?:
                | ({
                    creation_date?: (string | null) | undefined;
                    creator?: (string | null) | undefined;
                    notes?: (string | null) | undefined;
                    title?: (string | null) | undefined;
                  } | null)
                | undefined;
              internal_reference?: (string | null) | undefined;
              public_reference?: (string | null) | undefined;
              type:
                | 'accessories'
                | 'antique_arms'
                | 'armoire_dresser'
                | 'armor'
                | 'bedframe'
                | 'beer_barrel'
                | 'beer_bottle'
                | 'beer_case'
                | 'book'
                | 'bookcase_storage'
                | 'bowl'
                | 'bracelet'
                | 'brooch'
                | 'bus'
                | 'camera_electrical'
                | 'candelabra_candlestick'
                | 'car'
                | 'carpet_rug'
                | 'carriage'
                | 'cello'
                | 'ceramic'
                | 'chair'
                | 'chandelier'
                | 'clock'
                | 'clothing'
                | 'coin'
                | 'collectible_apparel'
                | 'comic_book_magazine'
                | 'cufflinks'
                | 'decorative_knife'
                | 'decorative_sword'
                | 'decoy'
                | 'desk_vanity'
                | 'dinnerware'
                | 'document_manuscript'
                | 'drums'
                | 'earrings'
                | 'eyeglasses'
                | 'figurine_doll'
                | 'firearm_weapon'
                | 'flatware'
                | 'floor_lamp'
                | 'floor_lamp_shade'
                | 'folding_screen'
                | 'footwear'
                | 'fossil'
                | 'game_balls'
                | 'glass_sculpture'
                | 'glassware'
                | 'guitar'
                | 'handbag'
                | 'headboard'
                | 'hunting_fishing'
                | 'lighting_fixture'
                | 'limousine'
                | 'media_console'
                | 'medical_equipment'
                | 'memorabilia'
                | 'mineral'
                | 'miniature_model'
                | 'mirror'
                | 'mixed_media_framed'
                | 'mixed_media_framed_glass'
                | 'mixed_media_framed_plexi'
                | 'mixed_media_unframed'
                | 'motorcycle'
                | 'musical_instrument'
                | 'necklace'
                | 'neon'
                | 'neon_sign'
                | 'new_media'
                | 'nightstand'
                | 'object_of_vertu'
                | 'other'
                | 'other_alcohols'
                | 'other_art'
                | 'other_automotive'
                | 'other_collectibles'
                | 'other_decorative_arts'
                | 'other_fashion'
                | 'other_furniture'
                | 'other_jewelry'
                | 'ottoman'
                | 'painting_framed'
                | 'painting_framed_glass'
                | 'painting_framed_plexi'
                | 'painting_unframed'
                | 'pedestal'
                | 'pedestal_case_glass'
                | 'pedestal_case_plexi'
                | 'photograph_framed'
                | 'photograph_framed_glass'
                | 'photograph_framed_plexi'
                | 'photograph_unframed'
                | 'piano'
                | 'pillow'
                | 'plaque'
                | 'porcelain_bowl'
                | 'porcelain_plate'
                | 'poster'
                | 'precious_stones'
                | 'prop'
                | 'record'
                | 'ring'
                | 'sconce'
                | 'sculpture'
                | 'serveware'
                | 'set'
                | 'sidecar'
                | 'snuff_box_cigarette_case'
                | 'sofa_loveseat_chaise'
                | 'spirits_barrel'
                | 'spirits_bottle'
                | 'spirits_case'
                | 'stamp'
                | 'table'
                | 'table_lamp'
                | 'table_lamp_shade'
                | 'tabletop_accessory'
                | 'tapestry'
                | 'taxidermy'
                | 'toy'
                | 'trading_card'
                | 'trailer'
                | 'trophy'
                | 'van'
                | 'vase_vessel'
                | 'violin'
                | 'watch'
                | 'wine_barrel'
                | 'wine_bottle'
                | 'wine_case'
                | 'work_on_paper_framed'
                | 'work_on_paper_framed_glass'
                | 'work_on_paper_framed_plexi'
                | 'work_on_paper_rolled'
                | 'work_on_paper_unframed';
              value: number | string;
              value_currency?:
                | (('CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD') | null)
                | undefined;
            }[]
          | null
        )
      | undefined;
  }[];
  packing_materials: (
    | 'alcohol_case'
    | 'lay_flat_wine_box'
    | 'blanket'
    | 'wardrobe_box'
    | 'cardboard_box'
    | 'chandelier_box'
    | 'chair_box'
    | 'dinnerware_box'
    | 'fedex_small_box'
    | 'fedex_medium_box'
    | 'fedex_large_box'
    | 'cbin_closed'
    | 'cbin_open'
    | 'ply_box'
    | 'fine_art_econo_crate'
    | 'fine_art_international_crate'
    | 'econo_crate'
    | 'international_econo_crate'
    | 'furniture_crate'
    | 'international_furniture_crate'
    | 'parcel_crate'
    | 'museum_crate'
    | 'international_museum_crate'
    | 'foam_lined_box'
    | 'cavity_box'
    | 'strongbox'
    | 'strongbox_airseapacking'
    | 'double_box'
    | 'double_box_airseapacking'
    | 'travel_frame'
    | 'travel_frame_art'
    | 'travel_frame_other'
    | 'a_frame'
    | 'slat_crate'
    | 'tri_wall_crate'
    | 'lockbox'
    | 'no_packing'
    | 'pallet'
    | 'international_pallet'
    | 'portfolio'
    | 'flat_mailer'
    | 'rug_rolled'
    | 'shadow_box'
    | 'slipcase'
    | 'slipcase_glass_tape'
    | 'poly_cardboard'
    | 'bubble_cardboard'
    | 'garment_bag'
    | 'poly_only'
    | 'dartek_only'
    | 'bubble_only'
    | 'cling_wrap'
    | 'cbin_communal'
    | 'sonotube'
    | 'stabilizing_box'
    | 'shipping_tube_small'
    | 'shipping_tube_large'
  )[];
  status?:
    | (
        | (
            | 'pending'
            | 'transit'
            | 'out_for_delivery'
            | 'delivered'
            | 'unknown'
            | 'notfound'
            | 'undelivered'
            | 'exception'
            | 'expired'
          )
        | null
      )
    | undefined;
  unit_of_measurement?: (string | null) | undefined;
  weight: number;
  weight_unit: string;
  width: number;
};
export type ShipmentExceptionTypeId =
  | 'change_of_address_request'
  | 'customs_information_required'
  | 'damaged_items'
  | 'direct_payment_required'
  | 'held_at_customs'
  | 'inaccurate_object_details'
  | 'incorrect_address'
  | 'label_hold'
  | 'lost_in_transit'
  | 'not_ready_for_delivery'
  | 'not_ready_for_release'
  | 'other'
  | 'prepayment_required'
  | 'requested_hold_to_collect'
  | 'requested_hold_to_deliver'
  | 'wrong_item';
export type ShipmentException = {
  updated_at: Date;
  created_at: Date;
  exception_type_label?: (string | null) | undefined;
  hold_until?: (string | null) | undefined;
  id: string;
  object_id?: (number | null) | undefined;
  package_id?: (number | null) | undefined;
  resolution?: (string | null) | undefined;
  shipment_id?: (string | null) | undefined;
  source: string;
  status: 'in_progress' | 'new' | 'resolved';
  type:
    | 'change_of_address_request'
    | 'customs_information_required'
    | 'damaged_items'
    | 'direct_payment_required'
    | 'held_at_customs'
    | 'inaccurate_object_details'
    | 'incorrect_address'
    | 'label_hold'
    | 'lost_in_transit'
    | 'not_ready_for_delivery'
    | 'not_ready_for_release'
    | 'other'
    | 'prepayment_required'
    | 'requested_hold_to_collect'
    | 'requested_hold_to_deliver'
    | 'wrong_item';
  user_notes?: (string[] | null) | undefined;
};
export type ShipmentSchedule = {
  delivery_end?: (Date | null) | undefined;
  delivery_start?: (Date | null) | undefined;
  delivery_window_modifier: string;
  pickup_end?: (Date | null) | undefined;
  pickup_start?: (Date | null) | undefined;
  pickup_window_modifier: string;
};
export type ShipmentTracking = {
  carrier_name: string;
  label_url?: (string | null) | undefined;
  label_format_urls: {
    pdf_4_x_6?: (string | null) | undefined;
    pdf_a4?: (string | null) | undefined;
    pdf_a4_half_page?: (string | null) | undefined;
    pdf_letter?: (string | null) | undefined;
    pdf_letter_half_page?: (string | null) | undefined;
    png_4_x_6?: (string | null) | undefined;
    zpl_12dpmm?: (string | null) | undefined;
    zpl_8dpmm?: (string | null) | undefined;
  } | null;
  package_id: number;
  tracking_number: string;
  url: string;
};
export type InsurancePolicy = {
  amount: number;
  amount_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
  id: string;
  insured_value: number;
  insured_value_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
};
export type Quote = {
  id: number;
  included_services: {
    amount: number;
    amount_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
    is_requested?: boolean | undefined;
    is_required?: boolean | undefined;
    name: string;
    sub_subtype: string;
    subtype:
      | 'specialized'
      | 'consolidated'
      | 'freight'
      | 'parcel'
      | 'collection'
      | 'delivery'
      | 'location'
      | 'unpacking'
      | 'condition'
      | 'installation'
      | 'deinstallation'
      | 'debris_disposal'
      | 'site_visit'
      | 'handling'
      | 'packing'
      | 'packing_materials'
      | 'receive_release'
      | 'warehouse'
      | 'customs'
      | 'coi'
      | 'administration'
      | 'taxes_duties'
      | 'fees'
      | 'security'
      | 'equipment';
    type:
      | 'transport'
      | 'location'
      | 'handling'
      | 'packing'
      | 'storage'
      | 'administration'
      | 'taxes_duties_fees'
      | 'security'
      | 'equipment';
    included_services: any[];
    metadata: {
      [x: string]: unknown;
    };
  }[];
  included_insurance_policy?:
    | ({
        amount: number;
        amount_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
        id: string;
        insured_value: number;
        insured_value_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
      } | null)
    | undefined;
  optional_services: {
    amount: number;
    amount_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
    is_requested?: boolean | undefined;
    is_required?: boolean | undefined;
    name: string;
    sub_subtype: string;
    subtype:
      | 'specialized'
      | 'consolidated'
      | 'freight'
      | 'parcel'
      | 'collection'
      | 'delivery'
      | 'location'
      | 'unpacking'
      | 'condition'
      | 'installation'
      | 'deinstallation'
      | 'debris_disposal'
      | 'site_visit'
      | 'handling'
      | 'packing'
      | 'packing_materials'
      | 'receive_release'
      | 'warehouse'
      | 'customs'
      | 'coi'
      | 'administration'
      | 'taxes_duties'
      | 'fees'
      | 'security'
      | 'equipment';
    type:
      | 'transport'
      | 'location'
      | 'handling'
      | 'packing'
      | 'storage'
      | 'administration'
      | 'taxes_duties_fees'
      | 'security'
      | 'equipment';
    included_services: any[];
  }[];
  quote_type: 'parcel' | 'premium' | 'select' | 'self_ship';
  status: string;
  total: number;
  total_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
};
export type QuotingStrategy = 'all_rates' | 'best_rate' | 'compare_carriers';
export type QuoteRequestListItem = {
  updated_at: Date;
  created_at: Date;
  id: string;
  bookable: {
    missing: string[];
    ready: boolean;
  };
  customs_end_use: 'for_resale' | 'not_for_resale';
  customs_process: 'ddu' | 'ddp' | 'ddp_optional';
  destination: {
    access_restrictions?:
      | (
          | (
              | 'elevator_only'
              | 'freight_elevator'
              | 'loading_dock'
              | 'loading_dock_low'
              | 'low_clearance'
              | 'non_paved'
              | 'stairs_only'
              | 'steep_gradient'
            )[]
          | null
        )
      | undefined;
    address_line_1?: (string | null) | undefined;
    address_line_2?: (string | null) | undefined;
    address_line_3?: (string | null) | undefined;
    city?: (string | null) | undefined;
    region?: (string | null) | undefined;
    postal_code?: (string | null) | undefined;
    country: string;
    title?: (string | null) | undefined;
    location_type?: (('commercial' | 'residential') | null) | undefined;
    contacts?:
      | (
          | {
              name: string;
              email_address?: (string | null) | undefined;
              phone_number?: (string | null) | undefined;
            }[]
          | null
        )
      | undefined;
    estimated_country?: string | undefined;
    estimated_region?: string | undefined;
    estimated_city?: string | undefined;
  };
  hosted_session_id: number | null;
  insurance: ('arta_transit_insurance' | 'no_arta_insurance') | null;
  internal_reference: string | null;
  log_request_id: string;
  object_count: number | null;
  origin: {
    access_restrictions?:
      | (
          | (
              | 'elevator_only'
              | 'freight_elevator'
              | 'loading_dock'
              | 'loading_dock_low'
              | 'low_clearance'
              | 'non_paved'
              | 'stairs_only'
              | 'steep_gradient'
            )[]
          | null
        )
      | undefined;
    address_line_1?: (string | null) | undefined;
    address_line_2?: (string | null) | undefined;
    address_line_3?: (string | null) | undefined;
    city?: (string | null) | undefined;
    region?: (string | null) | undefined;
    postal_code?: (string | null) | undefined;
    country: string;
    title?: (string | null) | undefined;
    location_type?: (('commercial' | 'residential') | null) | undefined;
    contacts?:
      | (
          | {
              name: string;
              email_address?: (string | null) | undefined;
              phone_number?: (string | null) | undefined;
            }[]
          | null
        )
      | undefined;
    estimated_country?: string | undefined;
    estimated_region?: string | undefined;
    estimated_city?: string | undefined;
  };
  public_reference?: (string | null) | undefined;
  quote_types: ('parcel' | 'premium' | 'select' | 'self_ship')[];
  quoting_strategy: 'all_rates' | 'best_rate' | 'compare_carriers';
  shortcode: string;
  status:
    | 'cancelled'
    | 'closed'
    | 'disqualified'
    | 'expired'
    | 'in_progress'
    | 'pending'
    | 'quoted';
  tags: {
    updated_at: Date;
    created_at: Date;
    id: string;
    created_by?: (number | null) | undefined;
    description?: (string | null) | undefined;
    name: string;
    updated_by?: (number | null) | undefined;
    color: string;
    is_active: boolean;
  }[];
};
export type EmailNotificationId =
  | 'booking'
  | 'cancelled'
  | 'collected'
  | 'collection'
  | 'complete'
  | 'custom_quoted_dashboard'
  | 'in_transit'
  | 'invoice'
  | 'self_ship_label'
  | 'payment'
  | 'scheduling'
  | 'eei';
export type Recipient = 'payer' | 'origin' | 'destination';
export type ArtaMimeType =
  | 'application/pdf'
  | 'application/vnd.ms-excel'
  | 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  | 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  | 'image/jpeg'
  | 'image/png'
  | 'text/csv'
  | 'video/mp4'
  | 'video/quicktime'
  | 'application/msword';
export type ArtaDocumentType =
  | 'bill_of_lading'
  | 'certificate_of_insurance'
  | 'certificate_of_insurance_template'
  | 'condition_report'
  | 'condition_check'
  | 'image'
  | 'instructions'
  | 'airway_bill'
  | 'commercial_invoice'
  | 'power_of_attorney'
  | 'proof_of_export'
  | 'proof_of_delivery'
  | 'quote'
  | 'shipping_label'
  | 'other';
export type ParcelTransportServices =
  | 'economy'
  | 'economy_freight'
  | 'ground'
  | 'next_day_air'
  | 'priority'
  | 'priority_freight'
  | 'second_day_air'
  | 'standard'
  | 'three_day';
export type ArtaComponent = {
  customs?:
    | ({
        country_of_origin?: (string | null) | undefined;
        hs_code?: (string | null) | undefined;
        medium?: (string | null) | undefined;
        temporary_admission?: (boolean | null) | undefined;
        merchant_product_id?: (string | null) | undefined;
        manufacturer_product_id?: (string | null) | undefined;
        manufacturer_product_id_standardized?: (boolean | null) | undefined;
        eu_exempt_category?: (boolean | null) | undefined;
      } | null)
    | undefined;
  details?:
    | ({
        creation_date?: (string | null) | undefined;
        creator?: (string | null) | undefined;
        notes?: (string | null) | undefined;
        title?: (string | null) | undefined;
      } | null)
    | undefined;
  internal_reference?: (string | null) | undefined;
  public_reference?: (string | null) | undefined;
  type:
    | 'accessories'
    | 'antique_arms'
    | 'armoire_dresser'
    | 'armor'
    | 'bedframe'
    | 'beer_barrel'
    | 'beer_bottle'
    | 'beer_case'
    | 'book'
    | 'bookcase_storage'
    | 'bowl'
    | 'bracelet'
    | 'brooch'
    | 'bus'
    | 'camera_electrical'
    | 'candelabra_candlestick'
    | 'car'
    | 'carpet_rug'
    | 'carriage'
    | 'cello'
    | 'ceramic'
    | 'chair'
    | 'chandelier'
    | 'clock'
    | 'clothing'
    | 'coin'
    | 'collectible_apparel'
    | 'comic_book_magazine'
    | 'cufflinks'
    | 'decorative_knife'
    | 'decorative_sword'
    | 'decoy'
    | 'desk_vanity'
    | 'dinnerware'
    | 'document_manuscript'
    | 'drums'
    | 'earrings'
    | 'eyeglasses'
    | 'figurine_doll'
    | 'firearm_weapon'
    | 'flatware'
    | 'floor_lamp'
    | 'floor_lamp_shade'
    | 'folding_screen'
    | 'footwear'
    | 'fossil'
    | 'game_balls'
    | 'glass_sculpture'
    | 'glassware'
    | 'guitar'
    | 'handbag'
    | 'headboard'
    | 'hunting_fishing'
    | 'lighting_fixture'
    | 'limousine'
    | 'media_console'
    | 'medical_equipment'
    | 'memorabilia'
    | 'mineral'
    | 'miniature_model'
    | 'mirror'
    | 'mixed_media_framed'
    | 'mixed_media_framed_glass'
    | 'mixed_media_framed_plexi'
    | 'mixed_media_unframed'
    | 'motorcycle'
    | 'musical_instrument'
    | 'necklace'
    | 'neon'
    | 'neon_sign'
    | 'new_media'
    | 'nightstand'
    | 'object_of_vertu'
    | 'other'
    | 'other_alcohols'
    | 'other_art'
    | 'other_automotive'
    | 'other_collectibles'
    | 'other_decorative_arts'
    | 'other_fashion'
    | 'other_furniture'
    | 'other_jewelry'
    | 'ottoman'
    | 'painting_framed'
    | 'painting_framed_glass'
    | 'painting_framed_plexi'
    | 'painting_unframed'
    | 'pedestal'
    | 'pedestal_case_glass'
    | 'pedestal_case_plexi'
    | 'photograph_framed'
    | 'photograph_framed_glass'
    | 'photograph_framed_plexi'
    | 'photograph_unframed'
    | 'piano'
    | 'pillow'
    | 'plaque'
    | 'porcelain_bowl'
    | 'porcelain_plate'
    | 'poster'
    | 'precious_stones'
    | 'prop'
    | 'record'
    | 'ring'
    | 'sconce'
    | 'sculpture'
    | 'serveware'
    | 'set'
    | 'sidecar'
    | 'snuff_box_cigarette_case'
    | 'sofa_loveseat_chaise'
    | 'spirits_barrel'
    | 'spirits_bottle'
    | 'spirits_case'
    | 'stamp'
    | 'table'
    | 'table_lamp'
    | 'table_lamp_shade'
    | 'tabletop_accessory'
    | 'tapestry'
    | 'taxidermy'
    | 'toy'
    | 'trading_card'
    | 'trailer'
    | 'trophy'
    | 'van'
    | 'vase_vessel'
    | 'violin'
    | 'watch'
    | 'wine_barrel'
    | 'wine_bottle'
    | 'wine_case'
    | 'work_on_paper_framed'
    | 'work_on_paper_framed_glass'
    | 'work_on_paper_framed_plexi'
    | 'work_on_paper_rolled'
    | 'work_on_paper_unframed';
  value: number | string;
  value_currency?:
    | (('CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD') | null)
    | undefined;
};
export type ArtaComponentType =
  | 'accessories'
  | 'antique_arms'
  | 'armoire_dresser'
  | 'armor'
  | 'bedframe'
  | 'beer_barrel'
  | 'beer_bottle'
  | 'beer_case'
  | 'book'
  | 'bookcase_storage'
  | 'bowl'
  | 'bracelet'
  | 'brooch'
  | 'bus'
  | 'camera_electrical'
  | 'candelabra_candlestick'
  | 'car'
  | 'carpet_rug'
  | 'carriage'
  | 'cello'
  | 'ceramic'
  | 'chair'
  | 'chandelier'
  | 'clock'
  | 'clothing'
  | 'coin'
  | 'collectible_apparel'
  | 'comic_book_magazine'
  | 'cufflinks'
  | 'decorative_knife'
  | 'decorative_sword'
  | 'decoy'
  | 'desk_vanity'
  | 'dinnerware'
  | 'document_manuscript'
  | 'drums'
  | 'earrings'
  | 'eyeglasses'
  | 'figurine_doll'
  | 'firearm_weapon'
  | 'flatware'
  | 'floor_lamp'
  | 'floor_lamp_shade'
  | 'folding_screen'
  | 'footwear'
  | 'fossil'
  | 'game_balls'
  | 'glass_sculpture'
  | 'glassware'
  | 'guitar'
  | 'handbag'
  | 'headboard'
  | 'hunting_fishing'
  | 'lighting_fixture'
  | 'limousine'
  | 'media_console'
  | 'medical_equipment'
  | 'memorabilia'
  | 'mineral'
  | 'miniature_model'
  | 'mirror'
  | 'mixed_media_framed'
  | 'mixed_media_framed_glass'
  | 'mixed_media_framed_plexi'
  | 'mixed_media_unframed'
  | 'motorcycle'
  | 'musical_instrument'
  | 'necklace'
  | 'neon'
  | 'neon_sign'
  | 'new_media'
  | 'nightstand'
  | 'object_of_vertu'
  | 'other'
  | 'other_alcohols'
  | 'other_art'
  | 'other_automotive'
  | 'other_collectibles'
  | 'other_decorative_arts'
  | 'other_fashion'
  | 'other_furniture'
  | 'other_jewelry'
  | 'ottoman'
  | 'painting_framed'
  | 'painting_framed_glass'
  | 'painting_framed_plexi'
  | 'painting_unframed'
  | 'pedestal'
  | 'pedestal_case_glass'
  | 'pedestal_case_plexi'
  | 'photograph_framed'
  | 'photograph_framed_glass'
  | 'photograph_framed_plexi'
  | 'photograph_unframed'
  | 'piano'
  | 'pillow'
  | 'plaque'
  | 'porcelain_bowl'
  | 'porcelain_plate'
  | 'poster'
  | 'precious_stones'
  | 'prop'
  | 'record'
  | 'ring'
  | 'sconce'
  | 'sculpture'
  | 'serveware'
  | 'set'
  | 'sidecar'
  | 'snuff_box_cigarette_case'
  | 'sofa_loveseat_chaise'
  | 'spirits_barrel'
  | 'spirits_bottle'
  | 'spirits_case'
  | 'stamp'
  | 'table'
  | 'table_lamp'
  | 'table_lamp_shade'
  | 'tabletop_accessory'
  | 'tapestry'
  | 'taxidermy'
  | 'toy'
  | 'trading_card'
  | 'trailer'
  | 'trophy'
  | 'van'
  | 'vase_vessel'
  | 'violin'
  | 'watch'
  | 'wine_barrel'
  | 'wine_bottle'
  | 'wine_case'
  | 'work_on_paper_framed'
  | 'work_on_paper_framed_glass'
  | 'work_on_paper_framed_plexi'
  | 'work_on_paper_rolled'
  | 'work_on_paper_unframed';
export type InboundHostedSession = {
  updated_at: Date;
  created_at: Date;
  id: number;
  additional_services?:
    | (
        | (
            | 'assembly'
            | 'debris_disposal'
            | 'deinstallation'
            | 'destination_additional_labor'
            | 'destination_building_coi'
            | 'destination_condition_check'
            | 'destination_full_condition_report'
            | 'destination_unpacking'
            | 'double_blind_bols'
            | 'installation'
            | 'origin_building_coi'
            | 'origin_condition_check'
            | 'origin_full_condition_report'
            | 'placement'
            | 'signature_delivery'
            | 'tarmac_supervision'
          )[]
        | null
      )
    | undefined;
  cancel_url?: (string | null) | undefined;
  customs_end_use: 'for_resale' | 'not_for_resale';
  customs_process: 'ddu' | 'ddp' | 'ddp_optional';
  destination: {
    access_restrictions?:
      | (
          | (
              | 'elevator_only'
              | 'freight_elevator'
              | 'loading_dock'
              | 'loading_dock_low'
              | 'low_clearance'
              | 'non_paved'
              | 'stairs_only'
              | 'steep_gradient'
            )[]
          | null
        )
      | undefined;
    address_line_1?: (string | null) | undefined;
    address_line_2?: (string | null) | undefined;
    address_line_3?: (string | null) | undefined;
    city?: (string | null) | undefined;
    region?: (string | null) | undefined;
    postal_code?: (string | null) | undefined;
    country: string;
    title?: (string | null) | undefined;
    location_type?: (('commercial' | 'residential') | null) | undefined;
    contacts?:
      | (
          | {
              name: string;
              email_address?: (string | null) | undefined;
              phone_number?: (string | null) | undefined;
            }[]
          | null
        )
      | undefined;
    estimated_country?: string | undefined;
    estimated_region?: string | undefined;
    estimated_city?: string | undefined;
  };
  insurance?:
    | (('arta_transit_insurance' | 'no_arta_insurance') | null)
    | undefined;
  internal_reference?: (string | null) | undefined;
  objects: {
    id?: (number | null) | undefined;
    internal_reference?: (string | null) | undefined;
    current_packing?:
      | (
          | (
              | 'alcohol_case'
              | 'lay_flat_wine_box'
              | 'blanket'
              | 'wardrobe_box'
              | 'cardboard_box'
              | 'chandelier_box'
              | 'chair_box'
              | 'dinnerware_box'
              | 'fedex_small_box'
              | 'fedex_medium_box'
              | 'fedex_large_box'
              | 'cbin_closed'
              | 'cbin_open'
              | 'ply_box'
              | 'fine_art_econo_crate'
              | 'fine_art_international_crate'
              | 'econo_crate'
              | 'international_econo_crate'
              | 'furniture_crate'
              | 'international_furniture_crate'
              | 'parcel_crate'
              | 'museum_crate'
              | 'international_museum_crate'
              | 'foam_lined_box'
              | 'cavity_box'
              | 'strongbox'
              | 'strongbox_airseapacking'
              | 'double_box'
              | 'double_box_airseapacking'
              | 'travel_frame'
              | 'travel_frame_art'
              | 'travel_frame_other'
              | 'a_frame'
              | 'slat_crate'
              | 'tri_wall_crate'
              | 'lockbox'
              | 'no_packing'
              | 'pallet'
              | 'international_pallet'
              | 'portfolio'
              | 'flat_mailer'
              | 'rug_rolled'
              | 'shadow_box'
              | 'slipcase'
              | 'slipcase_glass_tape'
              | 'poly_cardboard'
              | 'bubble_cardboard'
              | 'garment_bag'
              | 'poly_only'
              | 'dartek_only'
              | 'bubble_only'
              | 'cling_wrap'
              | 'cbin_communal'
              | 'sonotube'
              | 'stabilizing_box'
              | 'shipping_tube_small'
              | 'shipping_tube_large'
            )[]
          | null
        )
      | undefined;
    customs?:
      | ({
          country_of_origin?: (string | null) | undefined;
          hs_code?: (string | null) | undefined;
          medium?: (string | null) | undefined;
          temporary_admission?: (boolean | null) | undefined;
          merchant_product_id?: (string | null) | undefined;
          manufacturer_product_id?: (string | null) | undefined;
          manufacturer_product_id_standardized?: (boolean | null) | undefined;
          eu_exempt_category?: (boolean | null) | undefined;
        } | null)
      | undefined;
    details?:
      | ({
          materials?:
            | (
                | (
                    | 'stone_marble'
                    | 'precious_stones'
                    | 'fiber_synthetic'
                    | 'fabric_natural'
                    | 'taxidermy'
                    | 'carbon_fiber'
                    | 'live_animal'
                    | 'paper'
                    | 'glass'
                    | 'presious_metals'
                    | 'particleboard'
                    | 'styrofoam'
                    | 'wood'
                    | 'photo_film'
                    | 'sand'
                    | 'metal'
                    | 'plexiglass'
                    | 'aquatic_life'
                    | 'canvas'
                    | 'drywall'
                    | 'hard_plastic'
                    | 'vinyl'
                    | 'soft_plastic'
                    | 'leather'
                    | 'rubber'
                    | 'concreate'
                    | 'paint'
                    | 'electronics'
                    | 'fiber_natural'
                    | 'gas'
                    | 'fabric_synthetic'
                    | 'CITES'
                    | 'liquids'
                    | 'salts'
                  )[]
                | null
              )
            | undefined;
          creation_date?: (string | null) | undefined;
          creator?: (string | null) | undefined;
          notes?: (string | null) | undefined;
          title?: (string | null) | undefined;
          is_fragile?: (boolean | null) | undefined;
          is_cites?: (boolean | null) | undefined;
        } | null)
      | undefined;
    height?: ((number | string) | null) | undefined;
    width?: ((number | string) | null) | undefined;
    weight?: ((number | string) | null) | undefined;
    value: number | string;
    depth?: ((number | string) | null) | undefined;
    images?: (string[] | null) | undefined;
    public_reference?: (string | null) | undefined;
    subtype:
      | 'accessories'
      | 'antique_arms'
      | 'armoire_dresser'
      | 'armor'
      | 'bedframe'
      | 'beer_barrel'
      | 'beer_bottle'
      | 'beer_case'
      | 'book'
      | 'bookcase_storage'
      | 'bowl'
      | 'bracelet'
      | 'brooch'
      | 'bus'
      | 'camera_electrical'
      | 'candelabra_candlestick'
      | 'car'
      | 'carpet_rug'
      | 'carriage'
      | 'cello'
      | 'ceramic'
      | 'chair'
      | 'chandelier'
      | 'clock'
      | 'clothing'
      | 'coin'
      | 'collectible_apparel'
      | 'comic_book_magazine'
      | 'cufflinks'
      | 'decorative_knife'
      | 'decorative_sword'
      | 'decoy'
      | 'desk_vanity'
      | 'dinnerware'
      | 'document_manuscript'
      | 'drums'
      | 'earrings'
      | 'eyeglasses'
      | 'figurine_doll'
      | 'firearm_weapon'
      | 'flatware'
      | 'floor_lamp'
      | 'floor_lamp_shade'
      | 'folding_screen'
      | 'footwear'
      | 'fossil'
      | 'game_balls'
      | 'glass_sculpture'
      | 'glassware'
      | 'guitar'
      | 'handbag'
      | 'headboard'
      | 'hunting_fishing'
      | 'lighting_fixture'
      | 'limousine'
      | 'media_console'
      | 'medical_equipment'
      | 'memorabilia'
      | 'mineral'
      | 'miniature_model'
      | 'mirror'
      | 'mixed_media_framed'
      | 'mixed_media_framed_glass'
      | 'mixed_media_framed_plexi'
      | 'mixed_media_unframed'
      | 'motorcycle'
      | 'musical_instrument'
      | 'necklace'
      | 'neon'
      | 'neon_sign'
      | 'new_media'
      | 'nightstand'
      | 'object_of_vertu'
      | 'other'
      | 'other_alcohols'
      | 'other_art'
      | 'other_automotive'
      | 'other_collectibles'
      | 'other_decorative_arts'
      | 'other_fashion'
      | 'other_furniture'
      | 'other_jewelry'
      | 'ottoman'
      | 'painting_framed'
      | 'painting_framed_glass'
      | 'painting_framed_plexi'
      | 'painting_unframed'
      | 'pedestal'
      | 'pedestal_case_glass'
      | 'pedestal_case_plexi'
      | 'photograph_framed'
      | 'photograph_framed_glass'
      | 'photograph_framed_plexi'
      | 'photograph_unframed'
      | 'piano'
      | 'pillow'
      | 'plaque'
      | 'porcelain_bowl'
      | 'porcelain_plate'
      | 'poster'
      | 'precious_stones'
      | 'prepacked_box'
      | 'prop'
      | 'record'
      | 'ring'
      | 'sconce'
      | 'sculpture'
      | 'serveware'
      | 'set'
      | 'sidecar'
      | 'snuff_box_cigarette_case'
      | 'sofa_loveseat_chaise'
      | 'spirits_barrel'
      | 'spirits_bottle'
      | 'spirits_case'
      | 'stamp'
      | 'table'
      | 'table_lamp'
      | 'table_lamp_shade'
      | 'tabletop_accessory'
      | 'tapestry'
      | 'taxidermy'
      | 'toy'
      | 'trading_card'
      | 'trailer'
      | 'trophy'
      | 'van'
      | 'vase_vessel'
      | 'violin'
      | 'watch'
      | 'wine_barrel'
      | 'wine_bottle'
      | 'wine_case'
      | 'work_on_paper_framed'
      | 'work_on_paper_framed_glass'
      | 'work_on_paper_framed_plexi'
      | 'work_on_paper_rolled'
      | 'work_on_paper_unframed';
    type?: (string | null) | undefined;
    unit_of_measurement?: (string | null) | undefined;
    weight_unit?: (string | null) | undefined;
    value_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
    components?:
      | (
          | {
              customs?:
                | ({
                    country_of_origin?: (string | null) | undefined;
                    hs_code?: (string | null) | undefined;
                    medium?: (string | null) | undefined;
                    temporary_admission?: (boolean | null) | undefined;
                    merchant_product_id?: (string | null) | undefined;
                    manufacturer_product_id?: (string | null) | undefined;
                    manufacturer_product_id_standardized?:
                      | (boolean | null)
                      | undefined;
                    eu_exempt_category?: (boolean | null) | undefined;
                  } | null)
                | undefined;
              details?:
                | ({
                    creation_date?: (string | null) | undefined;
                    creator?: (string | null) | undefined;
                    notes?: (string | null) | undefined;
                    title?: (string | null) | undefined;
                  } | null)
                | undefined;
              internal_reference?: (string | null) | undefined;
              public_reference?: (string | null) | undefined;
              type:
                | 'accessories'
                | 'antique_arms'
                | 'armoire_dresser'
                | 'armor'
                | 'bedframe'
                | 'beer_barrel'
                | 'beer_bottle'
                | 'beer_case'
                | 'book'
                | 'bookcase_storage'
                | 'bowl'
                | 'bracelet'
                | 'brooch'
                | 'bus'
                | 'camera_electrical'
                | 'candelabra_candlestick'
                | 'car'
                | 'carpet_rug'
                | 'carriage'
                | 'cello'
                | 'ceramic'
                | 'chair'
                | 'chandelier'
                | 'clock'
                | 'clothing'
                | 'coin'
                | 'collectible_apparel'
                | 'comic_book_magazine'
                | 'cufflinks'
                | 'decorative_knife'
                | 'decorative_sword'
                | 'decoy'
                | 'desk_vanity'
                | 'dinnerware'
                | 'document_manuscript'
                | 'drums'
                | 'earrings'
                | 'eyeglasses'
                | 'figurine_doll'
                | 'firearm_weapon'
                | 'flatware'
                | 'floor_lamp'
                | 'floor_lamp_shade'
                | 'folding_screen'
                | 'footwear'
                | 'fossil'
                | 'game_balls'
                | 'glass_sculpture'
                | 'glassware'
                | 'guitar'
                | 'handbag'
                | 'headboard'
                | 'hunting_fishing'
                | 'lighting_fixture'
                | 'limousine'
                | 'media_console'
                | 'medical_equipment'
                | 'memorabilia'
                | 'mineral'
                | 'miniature_model'
                | 'mirror'
                | 'mixed_media_framed'
                | 'mixed_media_framed_glass'
                | 'mixed_media_framed_plexi'
                | 'mixed_media_unframed'
                | 'motorcycle'
                | 'musical_instrument'
                | 'necklace'
                | 'neon'
                | 'neon_sign'
                | 'new_media'
                | 'nightstand'
                | 'object_of_vertu'
                | 'other'
                | 'other_alcohols'
                | 'other_art'
                | 'other_automotive'
                | 'other_collectibles'
                | 'other_decorative_arts'
                | 'other_fashion'
                | 'other_furniture'
                | 'other_jewelry'
                | 'ottoman'
                | 'painting_framed'
                | 'painting_framed_glass'
                | 'painting_framed_plexi'
                | 'painting_unframed'
                | 'pedestal'
                | 'pedestal_case_glass'
                | 'pedestal_case_plexi'
                | 'photograph_framed'
                | 'photograph_framed_glass'
                | 'photograph_framed_plexi'
                | 'photograph_unframed'
                | 'piano'
                | 'pillow'
                | 'plaque'
                | 'porcelain_bowl'
                | 'porcelain_plate'
                | 'poster'
                | 'precious_stones'
                | 'prop'
                | 'record'
                | 'ring'
                | 'sconce'
                | 'sculpture'
                | 'serveware'
                | 'set'
                | 'sidecar'
                | 'snuff_box_cigarette_case'
                | 'sofa_loveseat_chaise'
                | 'spirits_barrel'
                | 'spirits_bottle'
                | 'spirits_case'
                | 'stamp'
                | 'table'
                | 'table_lamp'
                | 'table_lamp_shade'
                | 'tabletop_accessory'
                | 'tapestry'
                | 'taxidermy'
                | 'toy'
                | 'trading_card'
                | 'trailer'
                | 'trophy'
                | 'van'
                | 'vase_vessel'
                | 'violin'
                | 'watch'
                | 'wine_barrel'
                | 'wine_bottle'
                | 'wine_case'
                | 'work_on_paper_framed'
                | 'work_on_paper_framed_glass'
                | 'work_on_paper_framed_plexi'
                | 'work_on_paper_rolled'
                | 'work_on_paper_unframed';
              value: number | string;
              value_currency?:
                | (('CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD') | null)
                | undefined;
            }[]
          | null
        )
      | undefined;
  }[];
  origin?:
    | ({
        access_restrictions?:
          | (
              | (
                  | 'elevator_only'
                  | 'freight_elevator'
                  | 'loading_dock'
                  | 'loading_dock_low'
                  | 'low_clearance'
                  | 'non_paved'
                  | 'stairs_only'
                  | 'steep_gradient'
                )[]
              | null
            )
          | undefined;
        address_line_1?: (string | null) | undefined;
        address_line_2?: (string | null) | undefined;
        address_line_3?: (string | null) | undefined;
        city?: (string | null) | undefined;
        region?: (string | null) | undefined;
        postal_code?: (string | null) | undefined;
        country: string;
        title?: (string | null) | undefined;
        location_type?: (('commercial' | 'residential') | null) | undefined;
        contacts?:
          | (
              | {
                  name: string;
                  email_address?: (string | null) | undefined;
                  phone_number?: (string | null) | undefined;
                }[]
              | null
            )
          | undefined;
        estimated_country?: string | undefined;
        estimated_region?: string | undefined;
        estimated_city?: string | undefined;
      } | null)
    | undefined;
  preferred_parcel_transport_services?:
    | (
        | (
            | 'economy'
            | 'economy_freight'
            | 'ground'
            | 'next_day_air'
            | 'priority'
            | 'priority_freight'
            | 'second_day_air'
            | 'standard'
            | 'three_day'
          )[]
        | null
      )
    | undefined;
  preferred_quote_types?:
    | (('parcel' | 'premium' | 'select' | 'self_ship')[] | null)
    | undefined;
  public_reference?: (string | null) | undefined;
  shipping_notes?: (string | null) | undefined;
  success_url?: (string | null) | undefined;
  payment_process: 'checkout' | 'checkout_direct' | 'invoicing';
  private_token: string;
  shortcode: string;
  status:
    | 'cancelled'
    | 'closed'
    | 'disqualified'
    | 'expired'
    | 'in_progress'
    | 'pending'
    | 'quoted';
  url?: (string | null) | undefined;
  type?: (('booking' | 'inbound_booking') | null) | undefined;
  can_user_confirm_object_dimensions?: (boolean | null) | undefined;
  public_instructions_object_details?: (string | null) | undefined;
  public_instructions_location_quotes?: (string | null) | undefined;
  public_instructions_payment?: (string | null) | undefined;
  public_instructions_booking_review?: (string | null) | undefined;
  public_instructions_confirmation?: (string | null) | undefined;
  quoting_strategy: 'all_rates' | 'best_rate' | 'compare_carriers';
};
export type ArtaInboundObject = {
  id?: (number | null) | undefined;
  internal_reference?: (string | null) | undefined;
  current_packing?:
    | (
        | (
            | 'alcohol_case'
            | 'lay_flat_wine_box'
            | 'blanket'
            | 'wardrobe_box'
            | 'cardboard_box'
            | 'chandelier_box'
            | 'chair_box'
            | 'dinnerware_box'
            | 'fedex_small_box'
            | 'fedex_medium_box'
            | 'fedex_large_box'
            | 'cbin_closed'
            | 'cbin_open'
            | 'ply_box'
            | 'fine_art_econo_crate'
            | 'fine_art_international_crate'
            | 'econo_crate'
            | 'international_econo_crate'
            | 'furniture_crate'
            | 'international_furniture_crate'
            | 'parcel_crate'
            | 'museum_crate'
            | 'international_museum_crate'
            | 'foam_lined_box'
            | 'cavity_box'
            | 'strongbox'
            | 'strongbox_airseapacking'
            | 'double_box'
            | 'double_box_airseapacking'
            | 'travel_frame'
            | 'travel_frame_art'
            | 'travel_frame_other'
            | 'a_frame'
            | 'slat_crate'
            | 'tri_wall_crate'
            | 'lockbox'
            | 'no_packing'
            | 'pallet'
            | 'international_pallet'
            | 'portfolio'
            | 'flat_mailer'
            | 'rug_rolled'
            | 'shadow_box'
            | 'slipcase'
            | 'slipcase_glass_tape'
            | 'poly_cardboard'
            | 'bubble_cardboard'
            | 'garment_bag'
            | 'poly_only'
            | 'dartek_only'
            | 'bubble_only'
            | 'cling_wrap'
            | 'cbin_communal'
            | 'sonotube'
            | 'stabilizing_box'
            | 'shipping_tube_small'
            | 'shipping_tube_large'
          )[]
        | null
      )
    | undefined;
  customs?:
    | ({
        country_of_origin?: (string | null) | undefined;
        hs_code?: (string | null) | undefined;
        medium?: (string | null) | undefined;
        temporary_admission?: (boolean | null) | undefined;
        merchant_product_id?: (string | null) | undefined;
        manufacturer_product_id?: (string | null) | undefined;
        manufacturer_product_id_standardized?: (boolean | null) | undefined;
        eu_exempt_category?: (boolean | null) | undefined;
      } | null)
    | undefined;
  details?:
    | ({
        materials?:
          | (
              | (
                  | 'stone_marble'
                  | 'precious_stones'
                  | 'fiber_synthetic'
                  | 'fabric_natural'
                  | 'taxidermy'
                  | 'carbon_fiber'
                  | 'live_animal'
                  | 'paper'
                  | 'glass'
                  | 'presious_metals'
                  | 'particleboard'
                  | 'styrofoam'
                  | 'wood'
                  | 'photo_film'
                  | 'sand'
                  | 'metal'
                  | 'plexiglass'
                  | 'aquatic_life'
                  | 'canvas'
                  | 'drywall'
                  | 'hard_plastic'
                  | 'vinyl'
                  | 'soft_plastic'
                  | 'leather'
                  | 'rubber'
                  | 'concreate'
                  | 'paint'
                  | 'electronics'
                  | 'fiber_natural'
                  | 'gas'
                  | 'fabric_synthetic'
                  | 'CITES'
                  | 'liquids'
                  | 'salts'
                )[]
              | null
            )
          | undefined;
        creation_date?: (string | null) | undefined;
        creator?: (string | null) | undefined;
        notes?: (string | null) | undefined;
        title?: (string | null) | undefined;
        is_fragile?: (boolean | null) | undefined;
        is_cites?: (boolean | null) | undefined;
      } | null)
    | undefined;
  height?: ((number | string) | null) | undefined;
  width?: ((number | string) | null) | undefined;
  weight?: ((number | string) | null) | undefined;
  value: number | string;
  depth?: ((number | string) | null) | undefined;
  images?: (string[] | null) | undefined;
  public_reference?: (string | null) | undefined;
  subtype:
    | 'accessories'
    | 'antique_arms'
    | 'armoire_dresser'
    | 'armor'
    | 'bedframe'
    | 'beer_barrel'
    | 'beer_bottle'
    | 'beer_case'
    | 'book'
    | 'bookcase_storage'
    | 'bowl'
    | 'bracelet'
    | 'brooch'
    | 'bus'
    | 'camera_electrical'
    | 'candelabra_candlestick'
    | 'car'
    | 'carpet_rug'
    | 'carriage'
    | 'cello'
    | 'ceramic'
    | 'chair'
    | 'chandelier'
    | 'clock'
    | 'clothing'
    | 'coin'
    | 'collectible_apparel'
    | 'comic_book_magazine'
    | 'cufflinks'
    | 'decorative_knife'
    | 'decorative_sword'
    | 'decoy'
    | 'desk_vanity'
    | 'dinnerware'
    | 'document_manuscript'
    | 'drums'
    | 'earrings'
    | 'eyeglasses'
    | 'figurine_doll'
    | 'firearm_weapon'
    | 'flatware'
    | 'floor_lamp'
    | 'floor_lamp_shade'
    | 'folding_screen'
    | 'footwear'
    | 'fossil'
    | 'game_balls'
    | 'glass_sculpture'
    | 'glassware'
    | 'guitar'
    | 'handbag'
    | 'headboard'
    | 'hunting_fishing'
    | 'lighting_fixture'
    | 'limousine'
    | 'media_console'
    | 'medical_equipment'
    | 'memorabilia'
    | 'mineral'
    | 'miniature_model'
    | 'mirror'
    | 'mixed_media_framed'
    | 'mixed_media_framed_glass'
    | 'mixed_media_framed_plexi'
    | 'mixed_media_unframed'
    | 'motorcycle'
    | 'musical_instrument'
    | 'necklace'
    | 'neon'
    | 'neon_sign'
    | 'new_media'
    | 'nightstand'
    | 'object_of_vertu'
    | 'other'
    | 'other_alcohols'
    | 'other_art'
    | 'other_automotive'
    | 'other_collectibles'
    | 'other_decorative_arts'
    | 'other_fashion'
    | 'other_furniture'
    | 'other_jewelry'
    | 'ottoman'
    | 'painting_framed'
    | 'painting_framed_glass'
    | 'painting_framed_plexi'
    | 'painting_unframed'
    | 'pedestal'
    | 'pedestal_case_glass'
    | 'pedestal_case_plexi'
    | 'photograph_framed'
    | 'photograph_framed_glass'
    | 'photograph_framed_plexi'
    | 'photograph_unframed'
    | 'piano'
    | 'pillow'
    | 'plaque'
    | 'porcelain_bowl'
    | 'porcelain_plate'
    | 'poster'
    | 'precious_stones'
    | 'prepacked_box'
    | 'prop'
    | 'record'
    | 'ring'
    | 'sconce'
    | 'sculpture'
    | 'serveware'
    | 'set'
    | 'sidecar'
    | 'snuff_box_cigarette_case'
    | 'sofa_loveseat_chaise'
    | 'spirits_barrel'
    | 'spirits_bottle'
    | 'spirits_case'
    | 'stamp'
    | 'table'
    | 'table_lamp'
    | 'table_lamp_shade'
    | 'tabletop_accessory'
    | 'tapestry'
    | 'taxidermy'
    | 'toy'
    | 'trading_card'
    | 'trailer'
    | 'trophy'
    | 'van'
    | 'vase_vessel'
    | 'violin'
    | 'watch'
    | 'wine_barrel'
    | 'wine_bottle'
    | 'wine_case'
    | 'work_on_paper_framed'
    | 'work_on_paper_framed_glass'
    | 'work_on_paper_framed_plexi'
    | 'work_on_paper_rolled'
    | 'work_on_paper_unframed';
  type?: (string | null) | undefined;
  unit_of_measurement?: (string | null) | undefined;
  weight_unit?: (string | null) | undefined;
  value_currency: 'CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD';
  components?:
    | (
        | {
            customs?:
              | ({
                  country_of_origin?: (string | null) | undefined;
                  hs_code?: (string | null) | undefined;
                  medium?: (string | null) | undefined;
                  temporary_admission?: (boolean | null) | undefined;
                  merchant_product_id?: (string | null) | undefined;
                  manufacturer_product_id?: (string | null) | undefined;
                  manufacturer_product_id_standardized?:
                    | (boolean | null)
                    | undefined;
                  eu_exempt_category?: (boolean | null) | undefined;
                } | null)
              | undefined;
            details?:
              | ({
                  creation_date?: (string | null) | undefined;
                  creator?: (string | null) | undefined;
                  notes?: (string | null) | undefined;
                  title?: (string | null) | undefined;
                } | null)
              | undefined;
            internal_reference?: (string | null) | undefined;
            public_reference?: (string | null) | undefined;
            type:
              | 'accessories'
              | 'antique_arms'
              | 'armoire_dresser'
              | 'armor'
              | 'bedframe'
              | 'beer_barrel'
              | 'beer_bottle'
              | 'beer_case'
              | 'book'
              | 'bookcase_storage'
              | 'bowl'
              | 'bracelet'
              | 'brooch'
              | 'bus'
              | 'camera_electrical'
              | 'candelabra_candlestick'
              | 'car'
              | 'carpet_rug'
              | 'carriage'
              | 'cello'
              | 'ceramic'
              | 'chair'
              | 'chandelier'
              | 'clock'
              | 'clothing'
              | 'coin'
              | 'collectible_apparel'
              | 'comic_book_magazine'
              | 'cufflinks'
              | 'decorative_knife'
              | 'decorative_sword'
              | 'decoy'
              | 'desk_vanity'
              | 'dinnerware'
              | 'document_manuscript'
              | 'drums'
              | 'earrings'
              | 'eyeglasses'
              | 'figurine_doll'
              | 'firearm_weapon'
              | 'flatware'
              | 'floor_lamp'
              | 'floor_lamp_shade'
              | 'folding_screen'
              | 'footwear'
              | 'fossil'
              | 'game_balls'
              | 'glass_sculpture'
              | 'glassware'
              | 'guitar'
              | 'handbag'
              | 'headboard'
              | 'hunting_fishing'
              | 'lighting_fixture'
              | 'limousine'
              | 'media_console'
              | 'medical_equipment'
              | 'memorabilia'
              | 'mineral'
              | 'miniature_model'
              | 'mirror'
              | 'mixed_media_framed'
              | 'mixed_media_framed_glass'
              | 'mixed_media_framed_plexi'
              | 'mixed_media_unframed'
              | 'motorcycle'
              | 'musical_instrument'
              | 'necklace'
              | 'neon'
              | 'neon_sign'
              | 'new_media'
              | 'nightstand'
              | 'object_of_vertu'
              | 'other'
              | 'other_alcohols'
              | 'other_art'
              | 'other_automotive'
              | 'other_collectibles'
              | 'other_decorative_arts'
              | 'other_fashion'
              | 'other_furniture'
              | 'other_jewelry'
              | 'ottoman'
              | 'painting_framed'
              | 'painting_framed_glass'
              | 'painting_framed_plexi'
              | 'painting_unframed'
              | 'pedestal'
              | 'pedestal_case_glass'
              | 'pedestal_case_plexi'
              | 'photograph_framed'
              | 'photograph_framed_glass'
              | 'photograph_framed_plexi'
              | 'photograph_unframed'
              | 'piano'
              | 'pillow'
              | 'plaque'
              | 'porcelain_bowl'
              | 'porcelain_plate'
              | 'poster'
              | 'precious_stones'
              | 'prop'
              | 'record'
              | 'ring'
              | 'sconce'
              | 'sculpture'
              | 'serveware'
              | 'set'
              | 'sidecar'
              | 'snuff_box_cigarette_case'
              | 'sofa_loveseat_chaise'
              | 'spirits_barrel'
              | 'spirits_bottle'
              | 'spirits_case'
              | 'stamp'
              | 'table'
              | 'table_lamp'
              | 'table_lamp_shade'
              | 'tabletop_accessory'
              | 'tapestry'
              | 'taxidermy'
              | 'toy'
              | 'trading_card'
              | 'trailer'
              | 'trophy'
              | 'van'
              | 'vase_vessel'
              | 'violin'
              | 'watch'
              | 'wine_barrel'
              | 'wine_bottle'
              | 'wine_case'
              | 'work_on_paper_framed'
              | 'work_on_paper_framed_glass'
              | 'work_on_paper_framed_plexi'
              | 'work_on_paper_rolled'
              | 'work_on_paper_unframed';
            value: number | string;
            value_currency?:
              | (('CAD' | 'CHF' | 'EUR' | 'GBP' | 'HKD' | 'USD') | null)
              | undefined;
          }[]
        | null
      )
    | undefined;
};
export type AddressVerification = {
  updated_at: Date;
  created_at: Date;
  id: string;
  shortcode: string;
  status: 'success' | 'partial' | 'failed';
  match_level:
    | 'delivery_point'
    | 'premise'
    | 'thoroughfare'
    | 'locality'
    | 'administrative_area'
    | 'none';
  reference: string | null;
  input: {
    address_line_1: string;
    address_line_2: string | null;
    address_line_3: string | null;
    city: string | null;
    region: string | null;
    postal_code: string | null;
    country: string;
  };
  recommendation: {
    address_line_1: string | null;
    address_line_2: string | null;
    address_line_3: string | null;
    city: string | null;
    region: string | null;
    postal_code: string | null;
    country: string | null;
    latitude: number | null;
    longitude: number | null;
    is_residential: boolean | null;
  };
};
export type SelfShipCollection = {
  updated_at: Date;
  created_at: Date;
  id: string;
  status: 'scheduled' | 'closed' | 'cancelled' | 'incomplete';
  shortcode: string;
  closed_at: string | null;
  collection_date: string;
  collection_time: string;
  location: {
    address_line_1: string;
    address_line_2: string | null;
    city: string;
    region: string;
    postal_code: string;
    country: string;
    close_time: string;
    package_location: 'front' | 'none' | 'rear' | 'side';
    contact: {
      name: string;
      phone_number: string;
      email_address: string;
    };
  };
  service: {
    carrier: 'fedex';
    code: 'express' | 'ground';
    route: 'domestic' | 'international';
  };
};
export type SelfShipCollectionAvailabilityCheck = {
  location: {
    address_line_1: string;
    address_line_2: string | null;
    city: string;
    region: string;
    postal_code: string;
    country: string;
    close_time: string;
  };
  service: {
    carrier: 'fedex';
    code: 'express' | 'ground';
    route: 'domestic' | 'international';
  };
  collection_date: string;
  availabilities: {
    collection_date: string;
    collection_times: string[];
    residential_available: boolean;
  }[];
};
