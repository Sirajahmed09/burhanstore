# BURHAN STORE Business Operating System (BOS)
Version 1.0 — Foundation for a solo owner, 1–10 online orders/day, PKR 0 software budget.

## Purpose
Run the existing BURHAN STORE website as the source of truth for products and online orders. This operating system adds repeatable daily routines, manual controls, free record templates and clear automation priorities without changing storefront code, checkout, payment settings, production data or customer-facing behaviour.

## Non-negotiable safety rules
1. Do not deploy, merge this foundation into `main`, or change production website behaviour as part of this documentation setup.
2. Never put customer CNIC, card details, passwords, OTPs, full payment credentials or private addresses in shared spreadsheets.
3. Keep the website admin as the authoritative source for online orders and product stock. The spreadsheet is an operating log / reconciliation aid, not a second order database.
4. Do not mark an order confirmed until the customer has confirmed the order and the product is physically available or supplier availability is explicitly confirmed.
5. Do not place supplier orders, issue refunds, make payment transfers or change payment gateway settings automatically. Owner approval is mandatory.
6. Record actual costs and actual courier charges. Never treat sales revenue as profit.
7. Back up the templates and restrict access to the owner.

## Operating model: 50% system-assisted, 50% human-controlled
### System-assisted
- Website captures customer orders and stores order status.
- Existing admin dashboard provides order and stock overview.
- Free Google Sheets (or LibreOffice) holds daily cashbook, order reconciliation, inventory and supplier follow-up.
- WhatsApp Business quick replies handle routine customer communication.
- Calendar/reminders prompt daily close and supplier follow-ups.
- ChatGPT can draft SOPs, captions, replies and analyse owner-provided summaries; it must not receive passwords, OTPs or unnecessary customer personal data.

### Human-controlled
- Confirm COD orders and check unusual/fraud-risk orders.
- Confirm supplier stock, purchase price and delivery date before promising availability.
- Physically inspect/test product, pack it and verify parcel contents.
- Approve purchases, refunds, discounts, expenses and cash movements.
- Reconcile courier COD remittance and payment receipts.
- Handle complaints and exceptions.

## Source of truth
| Information | Primary record |
|---|---|
| Online order details and status | Website admin → Orders |
| Product title, selling price and website stock | Website admin → Products |
| Actual cash received/paid and expenses | Daily Cashbook template |
| Physical stock, reserved units and supplier availability | Inventory template + physical count |
| Courier tracking and remittance | Website order + Dispatch/Courier log |
| SOPs and staff instructions | This document |

Do not maintain two competing editable copies of the same order status. Update the website admin first, then copy only the minimum reference details to the daily log.

## Daily operating rhythm (solo owner)
### Opening — 10 minutes
1. Open admin dashboard and check new/pending orders.
2. Check any orders awaiting customer confirmation, supplier confirmation or dispatch.
3. Check low-stock products and physically count products that may be sold today.
4. Check available cash/e-float separately from stock purchasing cash.
5. Write today's starting cash in the cashbook.

### Order processing — for every order
1. Open the order in admin; verify order ID, items, quantities, total, phone and delivery address.
2. Contact the customer using the approved WhatsApp confirmation template. Do not send sensitive order details to unrelated numbers.
3. Verify product physically in hand OR get supplier's explicit confirmation of exact model/colour, landed cost and availability.
4. If unavailable, contact customer with honest options; do not mark packed or shipped.
5. Confirm the order in website admin only after the checks above.
6. Inspect and test the product. Record any defect; never ship a failed test unit.
7. Pack against the checklist. Photograph parcel and label for internal proof, avoiding exposure of customer data.
8. Book/handover to courier. Record tracking number and actual courier charge in the approved private record.
9. Update website status to the correct stage: Pending → Confirmed → Processing → Packed → Shipped → Delivered. Use Cancelled / Returned / Refunded only when the event actually occurred.
10. Follow up on exceptions and overdue shipments.

### Closing — 15 minutes
1. Compare website orders with the order log; investigate any missing or duplicate entry.
2. Record cash sales, COD received, online payments actually settled, expenses and owner withdrawals separately.
3. Reconcile courier handovers and COD remittances; mark unsettled COD as receivable, not cash.
4. Update stock movements and reserved quantities.
5. Calculate gross profit only for orders with reliable product cost and direct costs.
6. Write tomorrow's top three actions and any supplier follow-ups.

## Order confirmation message
Assalam-o-Alaikum! BURHAN STORE se aapka order receive hua hai. Barah-e-karam confirm kar dein:
- Product / colour / quantity: [details]
- Total payable: Rs [amount] (delivery included / separate as shown at checkout)
- Delivery city: [city]
- Phone number and address: [confirm details]
Aapki confirmation ke baad hum availability verify karke order process karenge. Shukriya.

## Packing quality checklist
- [ ] Correct product, model and colour
- [ ] Product physically inspected and tested
- [ ] Accessories/manual included only if listed
- [ ] No unsupported warranty/authenticity promise
- [ ] Product protected from movement/damage
- [ ] Correct customer label and tracking reference
- [ ] Parcel photo saved privately
- [ ] Website order status updated

## Inventory rules
Track these separately:
- Physical on-hand: units physically counted and saleable.
- Reserved: units assigned to confirmed, unshipped orders.
- Available: physical on-hand minus reserved.
- Supplier-confirmed: supplier has explicitly confirmed exact variant and quantity; this is NOT physical stock.
- Reorder point: owner-set minimum based on lead time and sales velocity.
- Damaged/returned: quarantine; do not count as saleable until inspected.

For a supplier-fulfilled product, show it as supplier-confirmed / sourcing required internally. Do not show it as ready-to-dispatch stock unless it is physically on hand. Reconcile physical count weekly.

## Finance rules
- Sales = customer amount charged for completed/accepted sales, not cash in hand.
- Gross profit = net product revenue minus product landed cost and direct per-order costs.
- Operating profit additionally subtracts operating expenses.
- COD awaiting courier remittance is receivable, not available cash.
- Owner withdrawal is not a business expense; record it separately.
- Never mix shop float/e-float, household cash and stock-purchase cash in one undifferentiated balance.
- Close the cashbook daily; investigate every unexplained difference.

## Customer support quick replies
1. Order received: use confirmation template above.
2. Availability pending: "Hum exact variant ki availability supplier/stock se verify kar rahe hain. Confirm hote hi aapko update karenge."
3. Dispatch: "Aapka order dispatch ho gaya hai. Tracking: [tracking number]."
4. Delay: "Courier/stock ki wajah se delay hua hai. Updated estimate: [honest date/range]. Agar aap wait nahi karna chahte to humein batayein."
5. Complaint: acknowledge, ask for order ID and clear issue description, preserve photos/video, then owner reviews before refund/replacement commitment.

## Weekly owner review — 30 minutes
- Orders received, confirmed, dispatched, delivered, cancelled and returned.
- Conversion and cancellation reasons where data is available.
- Sales, landed cost, courier expense, gross profit and cash difference.
- Physical stock vs admin stock.
- Supplier reliability: confirmed vs late / unavailable / defective.
- Top 3 products by units and gross profit (not revenue alone).
- One process improvement for next week.

## Key metrics
| Metric | Formula |
|---|---|
| Confirmation rate | Confirmed orders ÷ orders received |
| Dispatch rate | Dispatched orders ÷ confirmed orders |
| Delivery success rate | Delivered orders ÷ dispatched orders |
| Cancellation rate | Cancelled orders ÷ orders received |
| Gross profit/order | Revenue excluding delivery pass-through − landed product cost − direct order costs |
| Stock accuracy | Matching physical/admin units ÷ counted SKUs |
| COD outstanding | Courier COD due but not yet remitted |

Use actual data; do not invent targets before a 2–4 week baseline exists.

## Free tool setup
- Website admin: order/product source of truth.
- Google Sheets or LibreOffice: use the CSV templates in this folder.
- WhatsApp Business: save the quick replies above as Quick Replies; keep customer communication in the business account.
- Google Calendar / phone reminders: daily opening, daily close, weekly stock count and weekly review.
- Google Drive: keep one private owner-only folder for templates, invoices and supplier quotations. Do not enable public link sharing.

## 30-day implementation
### Days 1–3: Establish control
- Copy templates into a private Google Sheet or LibreOffice workbook.
- Enter current physical stock after counting.
- Record all pending website orders and reconcile status.
- Start daily cashbook close.

### Days 4–7: Standardise
- Save WhatsApp quick replies.
- Follow order and packing SOP for every order.
- Record supplier confirmation and landed cost before committing to a customer.
- Run first weekly stock count.

### Week 2: Measure
- Complete daily logs.
- Identify the 3 most common delays / errors.
- Calculate actual gross profit for each order where cost data is available.

### Week 3: Automate safely
- Use existing website notifications/admin features first.
- Add free calendar reminders and WhatsApp Quick Replies.
- Do not connect third-party automation to production admin or payments until API permissions, privacy, failure handling and cost are reviewed.

### Week 4: Owner-independence test
- Simulate a full day using only SOP and records.
- Check whether a trained helper could perform order confirmation and packing without access to finance/admin superuser credentials.
- Fix missing instructions before hiring.

## Hiring trigger
Do not hire solely because a system is being designed. Consider a part-time operations/packing helper only when order handling repeatedly consumes owner time needed for sourcing, marketing and finance, and when contribution margin can safely cover the wage. Give individual accounts and least-privilege access; never share the owner login.

## Automation roadmap (not yet implemented)
1. Order notification to owner — only if existing system lacks a reliable alert.
2. Daily order summary — read-only aggregation.
3. Low-stock reminder — based on validated physical stock.
4. Customer tracking message — only from verified courier tracking events.
5. Accounts summary — from reconciled cashbook, never estimates.

Every automation must have: owner visibility, error alert, manual override, audit trail, privacy minimisation and no autonomous money movement.

## Existing website capabilities observed in the repository
- Admin pages exist for employee management, owner approvals, security/audit trail and site settings.
- These are code-level features in the repository; their live production availability, database configuration and end-to-end behaviour have not been independently verified in this setup.
- Do not create staff accounts until hiring; keep the owner account private. Use employee-specific accounts and approval governance when staffing begins.

## Current implementation status
- [x] Repository reviewed; existing storefront/admin code left untouched.
- [x] Dedicated branch created for BOS foundation.
- [x] Operating guide and three CSV templates committed.
- [ ] Owner copies templates into private workspace and enters verified opening balances.
- [ ] Daily routines tested against live orders.
- [ ] Any code-level integration separately audited and tested before production deployment.

This document is an operating guide, not proof that external notifications, spreadsheet integrations, courier APIs or production automations are already connected.
