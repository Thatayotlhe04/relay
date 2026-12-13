"""Gate A scenario calculator. No external calls, credentials or billing."""
from decimal import Decimal as D
from pathlib import Path
import csv

SCALES = [(10, 100), (100, 300), (1000, 1500), (10000, 6000), (100000, 20000)]

def scenario(merchants, fixed, conversion=D('0.20')):
    n = D(merchants)
    enquiries = n * 500
    orders = enquiries * conversion
    gmv = orders * 50
    gross_fee = gmv * D('0.01')
    reversals = gross_fee * D('0.05')
    revenue = gross_fee - reversals
    variable = n * D('34.50')
    contribution = revenue - variable
    apple = n * 50  # sensitivity assumption, NOT a provider quote
    whatsapp = n * max(D(2500) - 1000, D(0)) * D('0.02')  # NOT verified rate
    processing = orders * D('0.95')
    return dict(merchants=merchants, enquiries=enquiries, unsuccessful_enquiries=enquiries-orders,
                orders=orders, gross_gmv=gmv, post_refund_gmv=gmv*D('0.95'),
                gross_platform_fees=gross_fee, platform_fee_reversals=reversals,
                net_platform_revenue=revenue, core_variable_economic_cost=variable,
                contribution_before_fixed=contribution,
                contribution_margin_percent=contribution/revenue*100,
                assumed_fixed_cost=D(fixed), partial_operating_result=contribution-fixed,
                merchant_apple_sensitivity=apple, merchant_whatsapp_sensitivity=whatsapp,
                merchant_processing_sensitivity=processing,
                relay_absorbs_processing_contribution=contribution-processing,
                relay_absorbs_all_external_contribution=contribution-apple-whatsapp-processing,
                monthly_api_operations=enquiries*10, monthly_persisted_events=enquiries*10,
                event_bytes_before_overhead=enquiries*10*2000)

def main():
    rows = [scenario(n, fixed) for n, fixed in SCALES]
    out = Path(__file__).with_name('UNIT-ECONOMICS.csv')
    with out.open('w', newline='') as f:
        writer = csv.DictWriter(f, fieldnames=rows[0].keys())
        writer.writeheader()
        for row in rows:
            writer.writerow({k: format(v.quantize(D('0.01')), 'f') if isinstance(v, D) else v
                             for k, v in row.items()})
    for row in rows:
        assert row['gross_platform_fees'] - row['platform_fee_reversals'] == row['net_platform_revenue']
        assert row['net_platform_revenue'] - row['core_variable_economic_cost'] == row['contribution_before_fixed']
    assert scenario(1, 0)['net_platform_revenue'] == D('47.50')
    assert scenario(1, 0)['relay_absorbs_all_external_contribution'] == D('-162.00')
    print('PASS: five scenario arithmetic checks and per-merchant reference checks. No application tests run.')
    print('Conversion sensitivity: net revenue / contribution per merchant before fixed costs')
    for c in ['0.10', '0.20', '0.30']:
        r = scenario(1, 0, D(c))
        print(c, r['net_platform_revenue'], r['contribution_before_fixed'])
    print(f'Generated {out.name}: {len(rows)} scenarios; all operating costs are assumptions.')

if __name__ == '__main__':
    main()
