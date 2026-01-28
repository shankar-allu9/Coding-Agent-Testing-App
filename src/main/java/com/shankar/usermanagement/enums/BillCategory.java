package com.shankar.usermanagement.enums;

/**
 * Bill payment categories supported by SmartPay.
 */
public enum BillCategory {
    ELECTRICITY("Electricity", "ELEC"),
    GAS("Gas Pipeline", "GAS"),
    WATER("Water Supply", "WATER"),
    MOBILE_POSTPAID("Mobile Postpaid", "MOBPOST"),
    MOBILE_PREPAID("Mobile Prepaid", "MOBPRE"),
    DTH("DTH / Cable TV", "DTH"),
    BROADBAND("Broadband / Internet", "BBAND"),
    LANDLINE("Landline", "LAND"),
    INSURANCE("Insurance Premium", "INS"),
    CREDIT_CARD("Credit Card", "CC"),
    LOAN_EMI("Loan EMI", "EMI"),
    EDUCATION("Education Fee", "EDU"),
    MUNICIPAL_TAX("Municipal Tax", "TAX"),
    FASTAG("FASTag Recharge", "FTAG"),
    LPG_GAS("LPG Gas Booking", "LPG");

    private final String displayName;
    private final String code;

    BillCategory(String displayName, String code) {
        this.displayName = displayName;
        this.code = code;
    }

    public String getDisplayName() {
        return displayName;
    }

    public String getCode() {
        return code;
    }
}
