// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { Page, type PageParams, PagePromise } from '../../../core/pagination';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * The [Credit Ledger Entry resource](/product-catalog/prepurchase) models prepaid credits within Orb.
 */
export class TopUps extends APIResource {
  /**
   * This endpoint allows you to create a new top-up for a specified customer's
   * balance. While this top-up is active, the customer's balance will added in
   * increments of the specified amount whenever the balance reaches the specified
   * threshold.
   *
   * If a top-up already exists for this customer in the same currency, the existing
   * top-up will be replaced.
   */
  create(
    customerID: string,
    body: TopUpCreateParams,
    options?: RequestOptions,
  ): APIPromise<TopUpCreateResponse> {
    return this._client.post(path`/customers/${customerID}/credits/top_ups`, { body, ...options });
  }

  /**
   * This endpoint returns a list of a customer's active top-ups. While a top-up is
   * active, the customer's balance is increased by the top-up amount whenever it
   * falls to the top-up's threshold.
   *
   * Top-ups that were deactivated or replaced by a newer top-up are only included
   * when `include_inactive` is true. Results are ordered by creation time, newest
   * first.
   *
   * The response also includes pagination_metadata, which lets the caller retrieve
   * the next page of results if they exist.
   */
  list(
    customerID: string,
    query: TopUpListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<TopUpListResponsesPage, TopUpListResponse> {
    return this._client.getAPIList(path`/customers/${customerID}/credits/top_ups`, Page<TopUpListResponse>, {
      query,
      ...options,
    });
  }

  /**
   * This deactivates the top-up and voids any invoices associated with pending
   * credit blocks purchased through the top-up.
   */
  delete(topUpID: string, params: TopUpDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { customer_id } = params;
    return this._client.delete(path`/customers/${customer_id}/credits/top_ups/${topUpID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * This endpoint allows you to create a new top-up for a specified customer's
   * balance. While this top-up is active, the customer's balance will added in
   * increments of the specified amount whenever the balance reaches the specified
   * threshold.
   *
   * If a top-up already exists for this customer in the same currency, the existing
   * top-up will be replaced.
   */
  createByExternalID(
    externalCustomerID: string,
    body: TopUpCreateByExternalIDParams,
    options?: RequestOptions,
  ): APIPromise<TopUpCreateByExternalIDResponse> {
    return this._client.post(path`/customers/external_customer_id/${externalCustomerID}/credits/top_ups`, {
      body,
      ...options,
    });
  }

  /**
   * This deactivates the top-up and voids any invoices associated with pending
   * credit blocks purchased through the top-up.
   */
  deleteByExternalID(
    topUpID: string,
    params: TopUpDeleteByExternalIDParams,
    options?: RequestOptions,
  ): APIPromise<void> {
    const { external_customer_id } = params;
    return this._client.delete(
      path`/customers/external_customer_id/${external_customer_id}/credits/top_ups/${topUpID}`,
      { ...options, headers: buildHeaders([{ Accept: '*/*' }, options?.headers]) },
    );
  }

  /**
   * This endpoint returns a list of a customer's active top-ups. While a top-up is
   * active, the customer's balance is increased by the top-up amount whenever it
   * falls to the top-up's threshold.
   *
   * Top-ups that were deactivated or replaced by a newer top-up are only included
   * when `include_inactive` is true. Results are ordered by creation time, newest
   * first.
   *
   * The response also includes pagination_metadata, which lets the caller retrieve
   * the next page of results if they exist.
   */
  listByExternalID(
    externalCustomerID: string,
    query: TopUpListByExternalIDParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<TopUpListByExternalIDResponsesPage, TopUpListByExternalIDResponse> {
    return this._client.getAPIList(
      path`/customers/external_customer_id/${externalCustomerID}/credits/top_ups`,
      Page<TopUpListByExternalIDResponse>,
      { query, ...options },
    );
  }
}

export type TopUpListResponsesPage = Page<TopUpListResponse>;

export type TopUpListByExternalIDResponsesPage = Page<TopUpListByExternalIDResponse>;

export interface TopUpInvoiceSettings {
  /**
   * Whether the credits purchase invoice should auto collect with the customer's
   * saved payment method.
   */
  auto_collection: boolean;

  /**
   * The number of days until the invoice is due, counting the start date as day 1,
   * so net 30 from October 1 is due October 30. The account's
   * [due date calculation method](/invoicing/payments#configuring-net-terms-and-collection-behavior)
   * sets whether the start date is the invoice date or the issuance date. If you
   * intend the invoice to be due on issue, set this to 0.
   */
  net_terms: number;

  /**
   * An optional memo to display on the invoice.
   */
  memo?: string | null;

  /**
   * When true, credit blocks created by this top-up will require that the
   * corresponding invoice is paid before they are drawn down from. If any topup
   * block is pending payment, further automatic top-ups will be paused until the
   * invoice is paid or voided.
   */
  require_successful_payment?: boolean;
}

export interface TopUpCreateResponse {
  id: string;

  /**
   * Whether the top-up is active. A top-up stops being active when it is deactivated
   * or replaced by a new top-up in the same currency.
   */
  active: boolean;

  /**
   * The amount to increment when the threshold is reached.
   */
  amount: string;

  /**
   * The creation time of the top-up in Orb.
   */
  created_at: string;

  /**
   * The currency or custom pricing unit to use for this top-up. If this is a
   * real-world currency, it must match the customer's invoicing currency.
   */
  currency: string;

  /**
   * Settings for invoices generated by triggered top-ups.
   */
  invoice_settings: TopUpInvoiceSettings;

  /**
   * How much, in the customer's currency, to charge for each unit.
   */
  per_unit_cost_basis: string;

  /**
   * The threshold at which to trigger the top-up. If the balance is at or below this
   * threshold, the top-up will be triggered.
   */
  threshold: string;

  /**
   * The number of days or months after which the top-up expires. If unspecified, it
   * does not expire.
   */
  expires_after?: number | null;

  /**
   * The unit of expires_after.
   */
  expires_after_unit?: 'day' | 'month' | null;
}

export interface TopUpListResponse {
  id: string;

  /**
   * Whether the top-up is active. A top-up stops being active when it is deactivated
   * or replaced by a new top-up in the same currency.
   */
  active: boolean;

  /**
   * The amount to increment when the threshold is reached.
   */
  amount: string;

  /**
   * The creation time of the top-up in Orb.
   */
  created_at: string;

  /**
   * The currency or custom pricing unit to use for this top-up. If this is a
   * real-world currency, it must match the customer's invoicing currency.
   */
  currency: string;

  /**
   * Settings for invoices generated by triggered top-ups.
   */
  invoice_settings: TopUpInvoiceSettings;

  /**
   * How much, in the customer's currency, to charge for each unit.
   */
  per_unit_cost_basis: string;

  /**
   * The threshold at which to trigger the top-up. If the balance is at or below this
   * threshold, the top-up will be triggered.
   */
  threshold: string;

  /**
   * The number of days or months after which the top-up expires. If unspecified, it
   * does not expire.
   */
  expires_after?: number | null;

  /**
   * The unit of expires_after.
   */
  expires_after_unit?: 'day' | 'month' | null;
}

export interface TopUpCreateByExternalIDResponse {
  id: string;

  /**
   * Whether the top-up is active. A top-up stops being active when it is deactivated
   * or replaced by a new top-up in the same currency.
   */
  active: boolean;

  /**
   * The amount to increment when the threshold is reached.
   */
  amount: string;

  /**
   * The creation time of the top-up in Orb.
   */
  created_at: string;

  /**
   * The currency or custom pricing unit to use for this top-up. If this is a
   * real-world currency, it must match the customer's invoicing currency.
   */
  currency: string;

  /**
   * Settings for invoices generated by triggered top-ups.
   */
  invoice_settings: TopUpInvoiceSettings;

  /**
   * How much, in the customer's currency, to charge for each unit.
   */
  per_unit_cost_basis: string;

  /**
   * The threshold at which to trigger the top-up. If the balance is at or below this
   * threshold, the top-up will be triggered.
   */
  threshold: string;

  /**
   * The number of days or months after which the top-up expires. If unspecified, it
   * does not expire.
   */
  expires_after?: number | null;

  /**
   * The unit of expires_after.
   */
  expires_after_unit?: 'day' | 'month' | null;
}

export interface TopUpListByExternalIDResponse {
  id: string;

  /**
   * Whether the top-up is active. A top-up stops being active when it is deactivated
   * or replaced by a new top-up in the same currency.
   */
  active: boolean;

  /**
   * The amount to increment when the threshold is reached.
   */
  amount: string;

  /**
   * The creation time of the top-up in Orb.
   */
  created_at: string;

  /**
   * The currency or custom pricing unit to use for this top-up. If this is a
   * real-world currency, it must match the customer's invoicing currency.
   */
  currency: string;

  /**
   * Settings for invoices generated by triggered top-ups.
   */
  invoice_settings: TopUpInvoiceSettings;

  /**
   * How much, in the customer's currency, to charge for each unit.
   */
  per_unit_cost_basis: string;

  /**
   * The threshold at which to trigger the top-up. If the balance is at or below this
   * threshold, the top-up will be triggered.
   */
  threshold: string;

  /**
   * The number of days or months after which the top-up expires. If unspecified, it
   * does not expire.
   */
  expires_after?: number | null;

  /**
   * The unit of expires_after.
   */
  expires_after_unit?: 'day' | 'month' | null;
}

export interface TopUpCreateParams {
  /**
   * The amount to increment when the threshold is reached.
   */
  amount: string;

  /**
   * The currency or custom pricing unit to use for this top-up. If this is a
   * real-world currency, it must match the customer's invoicing currency.
   */
  currency: string;

  /**
   * Settings for invoices generated by triggered top-ups.
   */
  invoice_settings: TopUpCreateParams.InvoiceSettings;

  /**
   * How much, in the customer's currency, to charge for each unit.
   */
  per_unit_cost_basis: string;

  /**
   * The threshold at which to trigger the top-up. If the balance is at or below this
   * threshold, the top-up will be triggered.
   */
  threshold: string;

  /**
   * The date from which the top-up is active. If unspecified, the top-up is active
   * immediately. This should not be more than 10 days in the past.
   */
  active_from?: string | null;

  /**
   * The number of days or months after which the top-up expires. If unspecified, it
   * does not expire.
   */
  expires_after?: number | null;

  /**
   * The unit of expires_after.
   */
  expires_after_unit?: 'day' | 'month' | null;
}

export namespace TopUpCreateParams {
  /**
   * Settings for invoices generated by triggered top-ups.
   */
  export interface InvoiceSettings {
    /**
     * Whether the credits purchase invoice should auto collect with the customer's
     * saved payment method.
     */
    auto_collection: boolean;

    /**
     * The number of days until the invoice is due, counting the start date as day 1,
     * so net 30 from October 1 is due October 30. The account's
     * [due date calculation method](/invoicing/payments#configuring-net-terms-and-collection-behavior)
     * sets whether the start date is the invoice date or the issuance date. If you
     * intend the invoice to be due on issue, set this to 0.
     */
    net_terms: number;

    /**
     * An optional memo to display on the invoice.
     */
    memo?: string | null;

    /**
     * When true, credit blocks created by this top-up will require that the
     * corresponding invoice is paid before they are drawn down from. If any topup
     * block is pending payment, further automatic top-ups will be paused until the
     * invoice is paid or voided.
     */
    require_successful_payment?: boolean;
  }
}

export interface TopUpListParams extends PageParams {
  /**
   * If true, also return top-ups that were deactivated or replaced by a newer
   * top-up.
   */
  include_inactive?: boolean;
}

export interface TopUpDeleteParams {
  customer_id: string;
}

export interface TopUpCreateByExternalIDParams {
  /**
   * The amount to increment when the threshold is reached.
   */
  amount: string;

  /**
   * The currency or custom pricing unit to use for this top-up. If this is a
   * real-world currency, it must match the customer's invoicing currency.
   */
  currency: string;

  /**
   * Settings for invoices generated by triggered top-ups.
   */
  invoice_settings: TopUpCreateByExternalIDParams.InvoiceSettings;

  /**
   * How much, in the customer's currency, to charge for each unit.
   */
  per_unit_cost_basis: string;

  /**
   * The threshold at which to trigger the top-up. If the balance is at or below this
   * threshold, the top-up will be triggered.
   */
  threshold: string;

  /**
   * The date from which the top-up is active. If unspecified, the top-up is active
   * immediately. This should not be more than 10 days in the past.
   */
  active_from?: string | null;

  /**
   * The number of days or months after which the top-up expires. If unspecified, it
   * does not expire.
   */
  expires_after?: number | null;

  /**
   * The unit of expires_after.
   */
  expires_after_unit?: 'day' | 'month' | null;
}

export namespace TopUpCreateByExternalIDParams {
  /**
   * Settings for invoices generated by triggered top-ups.
   */
  export interface InvoiceSettings {
    /**
     * Whether the credits purchase invoice should auto collect with the customer's
     * saved payment method.
     */
    auto_collection: boolean;

    /**
     * The number of days until the invoice is due, counting the start date as day 1,
     * so net 30 from October 1 is due October 30. The account's
     * [due date calculation method](/invoicing/payments#configuring-net-terms-and-collection-behavior)
     * sets whether the start date is the invoice date or the issuance date. If you
     * intend the invoice to be due on issue, set this to 0.
     */
    net_terms: number;

    /**
     * An optional memo to display on the invoice.
     */
    memo?: string | null;

    /**
     * When true, credit blocks created by this top-up will require that the
     * corresponding invoice is paid before they are drawn down from. If any topup
     * block is pending payment, further automatic top-ups will be paused until the
     * invoice is paid or voided.
     */
    require_successful_payment?: boolean;
  }
}

export interface TopUpDeleteByExternalIDParams {
  external_customer_id: string;
}

export interface TopUpListByExternalIDParams extends PageParams {
  /**
   * If true, also return top-ups that were deactivated or replaced by a newer
   * top-up.
   */
  include_inactive?: boolean;
}

export declare namespace TopUps {
  export {
    type TopUpInvoiceSettings as TopUpInvoiceSettings,
    type TopUpCreateResponse as TopUpCreateResponse,
    type TopUpListResponse as TopUpListResponse,
    type TopUpCreateByExternalIDResponse as TopUpCreateByExternalIDResponse,
    type TopUpListByExternalIDResponse as TopUpListByExternalIDResponse,
    type TopUpListResponsesPage as TopUpListResponsesPage,
    type TopUpListByExternalIDResponsesPage as TopUpListByExternalIDResponsesPage,
    type TopUpCreateParams as TopUpCreateParams,
    type TopUpListParams as TopUpListParams,
    type TopUpDeleteParams as TopUpDeleteParams,
    type TopUpCreateByExternalIDParams as TopUpCreateByExternalIDParams,
    type TopUpDeleteByExternalIDParams as TopUpDeleteByExternalIDParams,
    type TopUpListByExternalIDParams as TopUpListByExternalIDParams,
  };
}
