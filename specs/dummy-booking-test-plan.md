# Dummy Booking Website Comprehensive Test Plan

## Application Overview

Application: https://sqatools.in/dummy-booking-website/ (SkyTrip dummy flight-booking SPA embedded in the SQA Tools page). Cover positive, negative, boundary, navigation, responsive, and accessibility behavior across login, trip search, flight selection, traveller details, seat selection, payment, promotions, and confirmation. Each scenario is independent and starts in a fresh browser context at the website login screen. Use only the published demo account testuser / Test@123 and published dummy payment identifiers: successful card 4111 1111 1111 1111, declined card 4000 0000 0000 0002, UPI success@upi / failure@upi, promo SQA100. Use future dates relative to execution and synthetic passenger/contact data only; never use real payment details or personal data. No shared seed file is required; each test navigates to the URL and establishes its own starting state.

## Test Scenarios

### 1. Access and Authentication

**Seed:** `No shared seed file; fresh browser context at the login screen`

#### 1.1. Displays the booking login and demo guidance

**File:** `test/dummy-booking/access-login-screen.spec.ts`

**Steps:**
  1. Open a fresh browser context and navigate to https://sqatools.in/dummy-booking-website/.
    - expect: The page title identifies the dummy flight-booking website.
    - expect: The booking app shows the login form, demo account data, and the warning that bookings and payments are practice-only.

#### 1.2. Signs in with the valid demo user

**File:** `test/dummy-booking/login-valid-user.spec.ts`

**Steps:**
  1. Enter username testuser and password Test@123, then submit Log in.
    - expect: The login form is replaced by the authenticated booking search step.
    - expect: The app identifies the signed-in user and displays the booking progress steps.

#### 1.3. Rejects login with missing credentials

**File:** `test/dummy-booking/login-required-fields.spec.ts`

**Steps:**
  1. Leave username and password blank and submit Log in.
    - expect: Required-field feedback is shown.
    - expect: The user remains on the login step and is not authenticated.

#### 1.4. Rejects invalid login credentials

**File:** `test/dummy-booking/login-invalid-credentials.spec.ts`

**Steps:**
  1. Enter an unknown username or an incorrect password and submit Log in.
    - expect: An authentication error is displayed.
    - expect: The login form remains available and no booking controls are exposed as authenticated content.

#### 1.5. Blocks the locked demo account

**File:** `test/dummy-booking/login-locked-user.spec.ts`

**Steps:**
  1. Enter lockeduser and Test@123, then submit Log in.
    - expect: The error states that the account is locked and directs the user to contact support.
    - expect: The user remains unauthenticated on the login step.

#### 1.6. Toggles password visibility and Remember me

**File:** `test/dummy-booking/login-password-visibility.spec.ts`

**Steps:**
  1. Enter a password, toggle Show and Hide, and toggle Remember me on and off.
    - expect: Show reveals the password and Hide masks it again.
    - expect: Remember me reflects the selected and unselected state without changing the authentication result.

#### 1.7. Logs out and returns to the login screen

**File:** `test/dummy-booking/logout.spec.ts`

**Steps:**
  1. Sign in with the valid demo user, then select Log out.
    - expect: The login screen is displayed and authenticated booking content is no longer available.

### 2. Flight Search and Selection

**Seed:** `No shared seed file; fresh browser context at the login screen`

#### 2.1. Searches a valid one-way itinerary

**File:** `test/dummy-booking/search-one-way.spec.ts`

**Steps:**
  1. Sign in, choose Delhi (DEL) to Mumbai (BOM), select a departure date after today, keep One way selected, choose a cabin class and one adult, then search.
    - expect: Flight results are shown for the selected route, date, class, and passenger count.
    - expect: The trip summary reflects the same search criteria and available flights show route, times, stops, price, and seat availability.

#### 2.2. Searches and selects both legs of a round trip

**File:** `test/dummy-booking/search-round-trip.spec.ts`

**Steps:**
  1. Sign in, choose Delhi to Mumbai, select Round trip, choose a future departure and later return date, and search.
    - expect: Outbound results show Delhi to Mumbai and return results show Mumbai to Delhi on the selected dates.
    - expect: After selecting one flight per leg, the summary retains both flights and their correct directions, dates, and prices.

#### 2.3. Validates required route and departure date

**File:** `test/dummy-booking/search-required-route-date.spec.ts`

**Steps:**
  1. Submit search with origin and destination unselected, then provide a valid route but leave the departure date blank and submit again.
    - expect: The app identifies that both origin and destination must be selected for the incomplete route.
    - expect: The incomplete date search does not show flight results and provides clear departure-date feedback.

#### 2.4. Rejects identical origin and destination

**File:** `test/dummy-booking/search-same-city.spec.ts`

**Steps:**
  1. Select the same city for origin and destination, choose a future departure date, and search.
    - expect: The app displays an error that origin and destination cannot be the same city.
    - expect: The user remains on the search step and no results are shown.

#### 2.5. Validates past and out-of-order travel dates

**File:** `test/dummy-booking/search-date-boundaries.spec.ts`

**Steps:**
  1. Try a departure date before today, then try a round trip whose return date is earlier than its departure date.
    - expect: Past departure dates are blocked by the date control or rejected with clear validation.
    - expect: A return date earlier than departure is rejected and no invalid itinerary is displayed.

#### 2.6. Handles one-way and round-trip date selection

**File:** `test/dummy-booking/search-trip-type.spec.ts`

**Steps:**
  1. Switch between One way and Round trip, entering and clearing a return date.
    - expect: The selected trip type and return-date field remain consistent.
    - expect: A return date causes the itinerary to be treated as round trip; clearing it and selecting One way removes the return leg from the summary.

#### 2.7. Applies passenger count boundaries and infant rules

**File:** `test/dummy-booking/search-passenger-counts.spec.ts`

**Steps:**
  1. Exercise the available adult, child, and infant count options, including the lowest and highest selectable values, then search with a valid combination and with more infants than adults.
    - expect: Passenger selectors expose their supported ranges and the trip summary reflects the selected counts.
    - expect: A valid party proceeds to results with fare adjusted for its travellers.
    - expect: A party with more infants than adults is rejected with the message that each infant must travel with an adult.

#### 2.8. Swaps origin and destination

**File:** `test/dummy-booking/search-swap-cities.spec.ts`

**Steps:**
  1. Choose two different cities and activate Swap from and to cities.
    - expect: The origin and destination values exchange places and remain valid selections.

#### 2.9. Filters results to non-stop flights

**File:** `test/dummy-booking/search-nonstop-filter.spec.ts`

**Steps:**
  1. Search a route with both non-stop and connecting options, then enable Non-stop flights only.
    - expect: Every displayed result is non-stop.
    - expect: If no matching result exists, a clear empty state is shown without stale flight cards.

#### 2.10. Sorts flights by price, departure, and duration

**File:** `test/dummy-booking/search-sort-options.spec.ts`

**Steps:**
  1. Search for flights and select each available Sort by option: Lowest price, Earliest departure, and Shortest duration.
    - expect: The flight cards reorder according to the selected criterion.
    - expect: The selected sort option is visible and the route and trip summary remain unchanged.

#### 2.11. Modifies a search from flight results

**File:** `test/dummy-booking/search-modify-itinerary.spec.ts`

**Steps:**
  1. Search for an itinerary, open Modify search, change the route or date, and search again.
    - expect: The search form is reachable from results.
    - expect: New results and the trip summary reflect the modified criteria rather than the previous itinerary.

#### 2.12. Checks flight pricing and passenger seat availability

**File:** `test/dummy-booking/flight-price-seat-capacity.spec.ts`

**Steps:**
  1. Inspect result cards for a party whose size is at or above the displayed remaining seat count, then select an eligible flight.
    - expect: Displayed per-adult fares and remaining-seat counts are clear and consistent with the party size.
    - expect: A flight with insufficient capacity cannot be selected for the full party; an eligible flight can be selected and its fare is reflected in the summary.

### 3. Traveller and Contact Details

**Seed:** `No shared seed file; fresh browser context at the login screen`

#### 3.1. Fills valid single-traveller details

**File:** `test/dummy-booking/passenger-dummy-details.spec.ts`

**Steps:**
  1. Sign in, search for a valid future itinerary, select a flight, and use Fill dummy details on the traveller form.
    - expect: The helper populates the required traveller and contact fields with synthetic values.
    - expect: Valid details allow the user to continue to seat selection.

#### 3.2. Validates all required traveller and contact fields

**File:** `test/dummy-booking/passenger-required-fields.spec.ts`

**Steps:**
  1. Reach Traveller details and submit with all fields blank, then fill fields individually while leaving each required field blank in turn.
    - expect: The app reports the missing fields and highlights invalid controls.
    - expect: Title, first name, last name, date of birth, gender, nationality, email, and mobile number are required.
    - expect: Submission remains on Traveller details until required values are valid.

#### 3.3. Rejects malformed email and mobile values

**File:** `test/dummy-booking/passenger-invalid-contact.spec.ts`

**Steps:**
  1. Enter otherwise valid traveller details with malformed email values and malformed mobile numbers, including too-short and non-numeric values, then continue.
    - expect: Invalid email and mobile values receive clear field-level feedback.
    - expect: The user cannot proceed until valid contact values are entered.

#### 3.4. Validates traveller name and date-of-birth boundaries

**File:** `test/dummy-booking/passenger-date-and-name-boundaries.spec.ts`

**Steps:**
  1. Try blank, overlong, and punctuation-heavy names; a future date of birth; and birth dates inconsistent with adult, child, or infant age categories.
    - expect: Names and birth dates are validated without truncation or accepting impossible/future dates.
    - expect: Traveller age category and birth date must be consistent; valid boundary ages are handled correctly.

#### 3.5. Creates the correct forms for adults, children, and infants

**File:** `test/dummy-booking/passenger-mixed-party.spec.ts`

**Steps:**
  1. Search with multiple adults, at least one child, and an infant accompanied by an adult; inspect each generated traveller group and complete the required details.
    - expect: A separate traveller group is generated for every selected passenger with the correct passenger type.
    - expect: Infant details are supported and the infant is treated as travelling on an adult's lap rather than requiring an independent seat.

#### 3.6. Handles optional passport, meal, country code, and assistance options

**File:** `test/dummy-booking/passenger-passport-meal-contact-options.spec.ts`

**Steps:**
  1. Leave optional passport fields blank, then enter valid passport details and expiry; select meal preferences, a non-default country code, WhatsApp updates, and special assistance.
    - expect: Passport fields are optional; supplied values are validated and accepted when valid.
    - expect: Meal choice, country code, and selected contact/assistance preferences remain associated with the booking.
    - expect: Contact summary uses the selected country code and supplied contact data.

### 4. Seat Selection

**Seed:** `No shared seed file; fresh browser context at the login screen`

#### 4.1. Requires a seat assignment before continuing

**File:** `test/dummy-booking/seats-required.spec.ts`

**Steps:**
  1. Complete traveller details and attempt to continue to payment without selecting any seat.
    - expect: The app remains on seat selection and asks for a seat for each traveller and flight leg that requires one.

#### 4.2. Assigns an available standard seat

**File:** `test/dummy-booking/seats-select-free.spec.ts`

**Steps:**
  1. Select a free seat for a traveller and inspect the traveller selector and trip summary.
    - expect: The seat is marked as selected for the active traveller and is shown in the booking summary.
    - expect: The seat cannot be assigned to another traveller at the same time.

#### 4.3. Prevents selection of occupied seats

**File:** `test/dummy-booking/seats-occupied.spec.ts`

**Steps:**
  1. Inspect occupied seats in the seat map and attempt to activate one.
    - expect: Occupied seats are visibly identified and disabled or otherwise not selectable.
    - expect: No traveller is assigned an occupied seat.

#### 4.4. Updates total for an extra-legroom seat

**File:** `test/dummy-booking/seats-extra-legroom-price.spec.ts`

**Steps:**
  1. Select an available extra-legroom seat marked ₹800 and compare the booking total before and after selection.
    - expect: The selected seat is assigned and the fare increases by the published ₹800 charge per applicable selection.
    - expect: The fare summary remains arithmetically consistent.

#### 4.5. Auto-assigns seats for every traveller and round-trip leg

**File:** `test/dummy-booking/seats-auto-assign-round-trip.spec.ts`

**Steps:**
  1. For a multi-traveller round trip, use Auto-assign free seats and inspect assignments for each traveller on both legs.
    - expect: Each traveller who requires a seat receives an available seat on each flight leg.
    - expect: No seat is duplicated or occupied, and infant travellers remain on an adult's lap.
    - expect: Assigned outbound and return seats are reflected accurately on the payment review.

### 5. Payment and Promotions

**Seed:** `No shared seed file; fresh browser context at the login screen`

#### 5.1. Requires valid payment details and terms acceptance

**File:** `test/dummy-booking/payment-required-fields-terms.spec.ts`

**Steps:**
  1. Reach Review and pay and submit with payment fields blank and fare rules/terms unchecked; then accept terms while leaving payment details blank.
    - expect: The app reports missing payment fields and requires acceptance of the terms.
    - expect: No booking is confirmed while either required payment data or terms acceptance is missing.

#### 5.2. Completes payment with the successful test card

**File:** `test/dummy-booking/payment-card-success.spec.ts`

**Steps:**
  1. Select Card and enter a synthetic cardholder name, 4111 1111 1111 1111, a future expiry in MM/YY format, CVV 123, and accept the terms; submit payment.
    - expect: Valid test-card payment completes and opens Booking confirmed.
    - expect: The confirmation reflects the correct itinerary, travellers, seats, and amount paid.

#### 5.3. Handles a declined test card without confirming the booking

**File:** `test/dummy-booking/payment-card-declined.spec.ts`

**Steps:**
  1. Select Card and enter valid-format details with the published declined number 4000 0000 0000 0002, a future expiry, CVV 123, and accepted terms; submit payment.
    - expect: A payment-declined message is displayed.
    - expect: The user remains on Review and pay, can choose another test payment method, and no booking confirmation is created.

#### 5.4. Validates card number, expiry, CVV, and cardholder name

**File:** `test/dummy-booking/payment-card-format-boundaries.spec.ts`

**Steps:**
  1. Try a missing or malformed cardholder name, card numbers with fewer or more than 16 digits, an invalid or expired MM/YY value, and CVVs with fewer or more than three digits.
    - expect: Each invalid field receives clear validation and payment is blocked.
    - expect: Valid boundary-format values are accepted, and the test card remains the only approved card data used.

#### 5.5. Completes payment with the successful UPI test ID

**File:** `test/dummy-booking/payment-upi-success.spec.ts`

**Steps:**
  1. Select UPI, enter success@upi, accept terms, and submit payment.
    - expect: The dummy payment succeeds and the confirmation identifies UPI success@upi as the payment method.
    - expect: The confirmation states the booking is for practice and no real money was charged.

#### 5.6. Handles failed and malformed UPI IDs

**File:** `test/dummy-booking/payment-upi-failure.spec.ts`

**Steps:**
  1. Select UPI and submit failure@upi, then try a malformed UPI ID and an empty UPI ID.
    - expect: failure@upi produces a payment-declined message and no confirmation.
    - expect: Malformed or empty UPI values are rejected with clear validation and do not create a booking.

#### 5.7. Validates and completes net-banking payment

**File:** `test/dummy-booking/payment-netbanking.spec.ts`

**Steps:**
  1. Select Net banking, submit without choosing a bank, then select each available demo bank and submit with accepted terms.
    - expect: A bank must be selected before payment can proceed.
    - expect: Each listed demo bank can complete a dummy transaction and the confirmation reflects net banking.

#### 5.8. Applies the published promo code

**File:** `test/dummy-booking/payment-promo-valid.spec.ts`

**Steps:**
  1. Enter SQA100 and select Apply before submitting payment.
    - expect: The app confirms a ₹100 discount and updates the total by exactly ₹100.
    - expect: The applied discount and corrected total are retained through payment review and confirmation.

#### 5.9. Rejects invalid and repeated promo codes

**File:** `test/dummy-booking/payment-promo-invalid.spec.ts`

**Steps:**
  1. Apply an invalid code, an empty code, and SQA100 with surrounding whitespace or different letter case; reapply a code after it has already been accepted.
    - expect: Invalid or empty codes show a clear message and do not reduce the fare.
    - expect: A valid code applies at most once; repeated application does not stack discounts.
    - expect: A failed replacement does not leave a stale discount or an incorrect total.

#### 5.10. Switches payment methods without stale validation

**File:** `test/dummy-booking/payment-method-switching.spec.ts`

**Steps:**
  1. Trigger validation for Card, switch to UPI, then switch to Net banking and back to Card.
    - expect: Only fields relevant to the selected payment method are shown and required.
    - expect: Stale errors from a previously selected method do not block a valid new method.
    - expect: Switching methods does not duplicate discounts or alter the underlying itinerary fare.

### 6. Confirmation, Navigation, and Usability

**Seed:** `No shared seed file; fresh browser context at the login screen`

#### 6.1. Verifies confirmation details after a successful booking

**File:** `test/dummy-booking/confirmation-details.spec.ts`

**Steps:**
  1. Complete a valid dummy booking using a successful payment method.
    - expect: Booking confirmed is shown with a PNR and booking ID.
    - expect: Flight legs, route, dates, times, traveller names/types, seats, meal choices, payment method, and amount paid match the selections.
    - expect: The confirmation explicitly states no real ticket was issued and no money was charged.

#### 6.2. Confirms a round trip with multiple travellers

**File:** `test/dummy-booking/confirmation-round-trip.spec.ts`

**Steps:**
  1. Complete a round-trip booking with multiple adults and a child, assigned seats on both legs, and a valid dummy payment.
    - expect: Both flight legs and all travellers appear in confirmation.
    - expect: Outbound/return direction, dates, seats, and total amount match the review step.

#### 6.3. Opens the print e-ticket action safely

**File:** `test/dummy-booking/confirmation-print-ticket.spec.ts`

**Steps:**
  1. From Booking confirmed, select Print e-ticket and dismiss or inspect the browser print UI without submitting an external action.
    - expect: The print-friendly ticket contains the booking reference and itinerary details.
    - expect: The app remains usable and does not create another booking or charge.

#### 6.4. Starts a new booking after confirmation

**File:** `test/dummy-booking/confirmation-book-another.spec.ts`

**Steps:**
  1. From Booking confirmed, select Book another flight.
    - expect: The app returns to a fresh search step with no stale confirmation or payment state.
    - expect: A new itinerary can be started independently.

#### 6.5. Preserves or clears booking state correctly when navigating back

**File:** `test/dummy-booking/navigation-back-state.spec.ts`

**Steps:**
  1. Use Back from payment to seats, from seats to traveller details, and from flight results to Modify search; change values and continue again.
    - expect: Previously entered valid traveller details and intentional selections are retained where appropriate.
    - expect: Changing itinerary criteria invalidates dependent flight, seat, and fare data so stale selections are not charged or confirmed.

#### 6.6. Supports keyboard and narrow-viewport use

**File:** `test/dummy-booking/accessibility-responsive.spec.ts`

**Steps:**
  1. At desktop and mobile viewport sizes, navigate the login and booking flow using keyboard focus, Tab, Enter/Space, and labeled controls.
    - expect: The embedded booking form remains readable and operable without horizontal clipping at supported widths.
    - expect: Form controls have accessible names, errors are associated with fields, focus is visible, and the booking steps/headings communicate the current stage.
