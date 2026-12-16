
---
# 1.User Requirements

## 1.1 Functional Requirements

| ID       | Requirement                     | Description                                                                                                                            |
| -------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| UR-FR-01 | View Virtual Balance            | The user shall be able to view their available virtual balance.                                                                        |
| UR-FR-02 | Buy Company Stocks              | The user shall be able to select a company stock, enter a whole-number quantity, and buy shares using their available virtual balance. |
| UR-FR-03 | Sell Owned Shares               | The user shall be able to sell shares they already own and receive the corresponding virtual amount in their balance.                  |
| UR-FR-04 | Invest in Sector Funds          | The user shall be able to select and invest in an available sector fund.                                                               |
| UR-FR-05 | Browse Sector Funds             | The user shall be able to browse available sector funds and view their information.                                                    |
| UR-FR-06 | View Stock Forecast             | The user shall be able to view stock forecast information provided by the external API.                                                |
| UR-FR-07 | View Top Performing Stocks      | The user shall be able to view the five top-performing companies based on their stock price change.                                    |
| UR-FR-08 | View Investment Recommendations | The user shall be able to view investment recommendations based on analysis on the last 3 months of the prices.                        |
| UR-FR-09 | View Transaction Confirmation   | The user shall receive confirmation after a successful simulated stock or sector fund transaction.                                     |

## 1.2. Non-Functional Requirements

| ID | Requirement | Description |
|---|---|---|
| UR-NFR-01 | Ease of Use | The system shall provide a clear and easy-to-understand interface for users with different levels of stock market knowledge. |
| UR-NFR-02 | Clear Feedback | The system shall provide clear messages for successful operations, invalid inputs, insufficient balance, and service errors. |
| UR-NFR-03 | Data Readability | Stock prices, virtual balances, quantities, and investment values shall be displayed in a clear and understandable format. |
| UR-NFR-04 | Consistent Experience | The system shall maintain a consistent interface and interaction style across its main features. |

---

# 2. System Requirements

## 2.1 Functional Requirements

### 2.1.1 Virtual Balance Management

| ID | Requirement | Description |
|---|---|---|
| SR-FR-01 | Initialize Virtual Balance | The system shall assign each new user an initial virtual balance of 100,000. |
| SR-FR-02 | Retrieve User Balance | The system shall retrieve and display the user's current virtual balance. |
| SR-FR-03 | Update Virtual Balance | The system shall update the user's virtual balance after a successful simulated stock purchase, stock sale, or sector fund investment. |
| SR-FR-04 | Maintain Balance Accuracy | The system shall ensure that balance calculations and updates are accurate. |
| SR-FR-05 | Prevent User Balance Deposits | The system shall not provide functionality for users to add or deposit additional virtual money after the initial balance is assigned. |

### 2.1.2 Buying Company Stocks

| ID       | Requirement                 | Description                                                                                                                                                                                                       |
| -------- | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SR-FR-06 | Select Stock                | The system shall allow the user to select a company stock to buy.                                                                                                                                                 |
| SR-FR-07 | Validate Quantity           | The system shall validate that the entered share quantity is a positive whole number.                                                                                                                             |
| SR-FR-08 | Retrieve Latest Stock Price | The system shall retrieve the latest available price for the selected stock from the external API when processing the purchase.                                                                                   |
| SR-FR-09 | Calculate Purchase Cost     | The system shall calculate the total purchase cost using the latest retrieved stock price and requested quantity.                                                                                                 |
| SR-FR-10 | Check Available Balance     | The system shall verify that the user's virtual balance is sufficient to cover the purchase cost.                                                                                                                 |
| SR-FR-11 | Process Simulated Purchase  | If the quantity is valid and the balance is sufficient, the system shall deduct the purchase cost from the user's virtual balance.                                                                                |
| SR-FR-12 | Record Stock Transaction    | The system shall record the successful purchase transaction, including its type, quantity, execution price, and date.                                                                                             |
| SR-FR-13 | Update Share Holdings       | The system shall update the user's share holdings after a successful purchase.                                                                                                                                    |
| SR-FR-14 | Handle Purchase Errors      | The system shall reject invalid quantities, insufficient-balance purchases, and purchases that cannot be completed because the required price data is unavailable. It shall provide an appropriate error message. |

### 2.1.3 Selling Owned Shares

| ID | Requirement | Description |
|---|---|---|
| SR-FR-15 | Select Owned Stock | The system shall allow the user to select a stock from their existing share holdings. |
| SR-FR-16 | Validate Selling Quantity | The system shall validate that the requested selling quantity is a positive whole number and does not exceed the quantity of shares owned by the user. |
| SR-FR-17 | Retrieve Latest Stock Price | The system shall retrieve the latest available price for the selected stock from the external API when processing the sale. |
| SR-FR-18 | Calculate Selling Value | The system shall calculate the total selling value using the latest retrieved stock price and requested quantity. |
| SR-FR-19 | Process Simulated Sale | The system shall add the selling value to the user's virtual balance after a valid sale. |
| SR-FR-20 | Update Share Holdings After Sale | The system shall decrease the user's share holdings by the number of shares sold. |
| SR-FR-21 | Record Selling Transaction | The system shall record the successful selling transaction, including its type, quantity, execution price, and date. |
| SR-FR-22 | Handle Selling Errors | The system shall reject invalid selling quantities and requests that exceed the user's owned shares. It shall provide an appropriate error message. |

### 2.1.4 Sector Fund Investment

| ID | Requirement | Description |
|---|---|---|
| SR-FR-23 | Browse Available Funds | The system shall retrieve and display the available sector funds. |
| SR-FR-24 | Select Sector Fund | The system shall allow the user to select a sector fund for investment. |
| SR-FR-25 | Retrieve Fund Companies and Prices | The system shall retrieve the companies included in the selected sector fund and their latest available stock prices from the external API. |
| SR-FR-26 | Calculate Fund Investment Cost | The system shall calculate the total investment cost based on purchasing five shares of every company included in the selected sector fund. |
| SR-FR-27 | Check Available Balance | The system shall verify that the user's virtual balance is sufficient to cover the total fund investment cost. |
| SR-FR-28 | Process Simulated Fund Investment | If the user's virtual balance is sufficient and the required market data is available, the system shall deduct the total investment cost from the user's virtual balance. |
| SR-FR-29 | Update Share Holdings | The system shall add five shares of each company in the selected sector fund to the user's holdings after a successful fund investment. |
| SR-FR-30 | Record Fund Investment | The system shall record the successful sector fund investment and its relevant details. |
| SR-FR-31 | Handle Fund Investment Errors | The system shall reject an investment if the user's virtual balance is insufficient or the required company or price data is unavailable. It shall provide an appropriate error message. |

### 2.1.5 Stock Information and Market Data

| ID | Requirement | Description |
|---|---|---|
| SR-FR-32 | Fetch Current Stock Prices | The system shall communicate with the configured external stock market APIs to retrieve stock prices. |
| SR-FR-33 | Display Stock Forecast | The system shall retrieve and display stock forecast data provided by the external API. The API provides data for up to 50 companies with the highest change relative to their stock prices. |
| SR-FR-34 | Retrieve Top Performing Stocks | The system shall retrieve stock price change data from the external API and identify the five companies with the highest price change. |
| SR-FR-35 | Display Top Performing Stocks | The system shall display the five top-performing companies to the user. |
| SR-FR-36 | Build Sector Funds | The system shall provide sector funds consisting of the largest companies in each industry. |
| SR-FR-37 | Retrieve Sector Company Market Data | The system shall retrieve the stock price and price change for the companies included in each sector fund from the external API. |
| SR-FR-38 | Handle Stock API Failure | The system shall handle unavailable or failed responses from the external APIs and inform the user when the requested operation cannot be completed. |
| SR-FR-39 | Use Latest Available Price | The system shall use the latest available stock price returned by the external API when processing a simulated purchase or sale. If the price changes after it was initially displayed, the latest retrieved price shall be used for the transaction calculation. |

### 2.1.6 Investment Recommendations

| ID       | Requirement                                  | Description                                                                                    |
| -------- | -------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| SR-FR-40 | Retrieve company symbol  for Recommendations | The system shall retrieve the company symbol to be sent to get API investment recommendations. |
| SR-FR-41 | Retrieve Recommendation Market Data          | The system shall retrieve the analysis from API to be recommendations helping for him.         |
| SR-FR-42 | Display Recommendations                      | The system shall display the analytical recommendations to the user.                           |

## 2.2. Non-Functional Requirements

### 2.2.1 Performance

| ID | Requirement | Description |
|---|---|---|
| SR-NFR-01 | Response Time | The system should respond to normal user requests within an acceptable time under expected usage conditions. |
| SR-NFR-02 | API Response Handling | The system shall handle external API response delays and failures without leaving an investment operation in an inconsistent state. |
| SR-NFR-03 | Efficient Data Retrieval | The system should retrieve and process stock, fund, and user data efficiently. |

### 2.2.2 Reliability and Data Integrity

| ID | Requirement | Description |
|---|---|---|
| SR-NFR-04 | Transaction Consistency | Each simulated investment operation shall update the virtual balance, relevant holdings or investments, and transaction records consistently. |
| SR-NFR-05 | Prevent Invalid Balance Updates | The system shall prevent operations from causing an invalid virtual balance, including an unintended negative balance. |
| SR-NFR-06 | Data Persistence | User balances, share holdings, fund investments, and transaction records shall remain available after the user ends a session or the application is restarted. |
| SR-NFR-07 | Failure Safety | If an investment operation fails, the system shall not leave partially applied balance, holding, investment, or transaction updates. |

### 2.2.3 Security

| ID | Requirement | Description |
|---|---|---|
| SR-NFR-08 | User Data Protection | The system shall protect users' stored data from unauthorized access. |
| SR-NFR-09 | Operation Authorization | The system shall ensure that a user can access and modify only their own balance, holdings, investments, and transaction records. |
| SR-NFR-10 | Input Validation | The system shall validate user inputs on the server side before processing operations. |
| SR-NFR-11 | External API Credentials | Any credentials used to access the external stock market APIs shall be stored and handled securely. |

### 2.2.4 External Integration

| ID | Requirement | Description |
|---|---|---|
| SR-NFR-12 | Stock Market API Integration | The system shall integrate with the Financial Modeling Prep Stock Quote API and the Twelve Data API to retrieve the required market data. |
| SR-NFR-13 | External Data Validation | The system shall validate the structure and usability of data received from the external APIs before using it in calculations or displaying it. |
| SR-NFR-14 | API Failure Isolation | Failure of an external API shall not corrupt or directly modify stored virtual balances, holdings, or transaction records. |

### 2.2.5 Maintainability

| ID | Requirement | Description |
|---|---|---|
| SR-NFR-15 | Maintainable Design | The system should be organized so that its main features can be maintained and modified without requiring unnecessary changes to unrelated features. |
| SR-NFR-16 | Error Handling | The system shall handle application and integration errors in a controlled manner without exposing internal technical details to users. |
