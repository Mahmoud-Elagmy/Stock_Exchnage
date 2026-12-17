
https://mahmoud-elagmy.github.io/Stock_Exchnage/
# Stock Market Simulation System

A virtual stock market platform for exploring market data and practicing investment decisions without using real money or executing real trades.

> **Starting Virtual Balance:** `$100,000`
> 
> Users cannot deposit or add virtual money. The balance changes through simulated investment transactions.

---

## Contents

- [Overview](#overview)
- [System Scope](#system-scope)
- [Actors](#actors)
- [Use Cases](#use-cases)
- [System Design](#system-design)
- [System Workflows](#system-workflows)
- [Data Flow Diagram](#data-flow-diagram)
- [External APIs](#external-apis)
- [Business Logic](#business-logic)

---

## Overview

The system allows users to browse stock market information, explore sector funds, receive investment recommendations, and simulate buying and selling shares using a fixed virtual balance.

Market prices and related stock information are retrieved from external financial data APIs. All transactions inside the platform are simulated.

<a id="system-scope"></a>

## System Scope

**Included**

- Browse company stocks and current market information.
- View the top-performing stocks and stock forecast data.
- Browse sector funds.
- View balance-based investment recommendations.
- Simulate buying and selling company shares.
- Simulate investments in sector funds.
- View and update the user's virtual balance through transactions.


**Not included**

- Real stock market trading.
- Real deposits, withdrawals, or bank integration.
- Adding extra virtual money to the initial balance.


<a id="actors"></a>

## Actors

| Actor         | Role                                                                     |
| ------------- | ------------------------------------------------------------------------ |
| **User**      | Browses market information and performs simulated investment operations. |
| **Stock API** | Supplies current prices and market data to the system and analysis used for recommendations .                  |

<a id="use-cases"></a>

## Use Cases

The following diagram summarizes the main interactions available to the user.

```mermaid
flowchart LR
    subgraph UserSide[" "]
        direction TB
        User([User])
    end

    subgraph SMS["Stock Market Simulation System"]
        direction TB
        Top([View Top Performing Stocks])
        Balance([View / Update Balance])
        Recs([View Stock Recommendations])
        Funds([Browse Sector Funds])
        Buy([Buy Company Stock])
        Invest([Invest in Sector Fund])
        Sell([Sell Owned Shares])
        Forecast([View Stock Forecast])
    end

    subgraph External["External Service"]
        direction TB
        Prices([Fetch Market Data])
        API([Stock API])
    end

    User --- Top
    User --- Balance
    User --- Recs
    User --- Funds
    User --- Buy
    User --- Invest
    User --- Sell
    User --- Forecast

    Top --- Prices
    Recs --- Prices
    Funds --- Prices
    Buy --- Prices
    Invest --- Prices
    Sell --- Prices
    Forecast --- Prices
    Prices --- API
```

<a id="system-design"></a>

## System Design

The class diagram below gives a simplified view of the system's main classes and their relationships.

```mermaid
classDiagram
    class User {
        -int userId
        -string name
        -string email
        +double balance
        +updateBalance(amount)
        +buyStock(stock, quantity)
        +sellShares(stock, quantity)
        +investInFund(fund, amount)
    }

    class Stock {
        +int stockId
        +string companyName
        +getTopPerformingStocks()
        +getRecommendations()
    }

    class SectorFund {
        +int fundId
        +string name
        +string sector
        +double currentValue
    }

    class FundInvestment {
        +int investmentId
        +double amount
        +Date investmentDate
    }

    class ShareHolding {
        +int holdingId
        +int quantity
        +double averagePrice
    }

    class StockTransaction {
        +int transactionId
        +string type
        +int quantity
        +double price
        +Date date
    }

    class StockPrice {
        +int priceId
        +double price
        +Date recordedAt
    }

    class StockForecast {
        +int forecastId
        +double currentPrice
        +displayForecast()
    }

    class StockAPI {
        +fetchCurrentPrice()
        +fetchRecommendations()
    }

    User "1" --> "0..*" ShareHolding : owns
    User "1" --> "0..*" StockTransaction : performs
    User "1" --> "0..*" FundInvestment : makes
    Stock "1" --> "0..*" StockPrice : has price records
    Stock "1" --> "0..*" StockForecast : has forecast data
    SectorFund "1" --> "0..*" FundInvestment : receives
    StockAPI ..> StockPrice : fetches
    Stock "1" --> "0..*" ShareHolding : has holdings
    Stock "1" --> "0..*" StockTransaction : has transactions
```

<a id="system-workflows"></a>

## System Workflows

### 1. Buying Company Stock

The user selects a stock, enters a valid whole-number quantity, and the system checks the latest price and available balance before completing the purchase.

```mermaid
flowchart TD
    A([Start]) --> B[Select stock]
    B --> C{View forecast?}
    C -- Yes --> D[Display stock forecast]
    C -- No --> C2{View recommendations?}
    D --> C2
    C2 -- Yes --> D_rec[Display analyst recommendations]
    C2 -- No --> E[Enter quantity]
    D_rec --> E
    E --> F[Validate quantity]
    F --> G{Quantity valid?}
    G -- No --> H[Show input error]
    H --> E
    G -- Yes --> I[Request current price]
    I --> J{Price received?}
    J -- No --> K[Show service error]
    K --> Z([End])
    J -- Yes --> L[Calculate total cost]
    L --> M{Balance sufficient?}
    M -- No --> N[Show balance error]
    N --> Z
    M -- Yes --> O[Deduct cost from balance]
    O --> P[Record transaction]
    P --> Q[Update share holding]
    Q --> R[Show confirmation]
    R --> Z
```

### 2. Buying Company Stock — Sequence

```mermaid
sequenceDiagram
    actor User
    participant System
    participant StockAPI
    participant Balance as Balance Service

    User->>System: buyStock(company, quantity)
    System->>StockAPI: getCurrentPrice(company)
    StockAPI-->>System: latest stock price
    System->>Balance: check available balance
    Balance-->>System: current balance
    System->>System: calculate total cost

    alt Valid quantity and sufficient balance
        System->>Balance: deduct purchase cost
        System->>System: record transaction
        System->>System: update share holding
        System-->>User: purchase confirmation
    else Validation or balance failure
        System-->>User: show error
    end
```

### 3. Selling Owned Shares

```mermaid
sequenceDiagram
    actor User
    participant System
    participant StockAPI
    participant Balance as Balance Service

    User->>System: sellShares(company, quantity)
    System->>System: validate owned quantity
    System->>StockAPI: getCurrentPrice(company)
    StockAPI-->>System: latest stock price
    System->>System: calculate sale value
    System->>Balance: add sale value to balance
    System->>System: record transaction
    System->>System: update share holding
    System-->>User: sale confirmation
```

### 4. Sector Fund Investment

```mermaid
sequenceDiagram
    actor User
    participant System
    participant StockAPI
    participant Balance as Balance Service

    User->>System: invest in fund
    System->>System: get companies in fund
    loop Each company in the fund
        System->>StockAPI: getCurrentPrice(company)
        StockAPI-->>System: latest stock price
    end
    System->>System: calculate total investment cost
    System->>Balance: check available balance
    alt Sufficient balance
        System->>Balance: deduct investment cost
        System->>System: record fund investment
        System->>System: update share holdings
        System-->>User: investment confirmation
    else Insufficient balance
        System-->>User: show balance error
    end
```

### 5. Market Information and Recommendations

```mermaid
sequenceDiagram
    actor User
    participant System
    participant StockService
    participant StockAPI

    User->>System: request market information
    System->>StockService: request selected data

    alt Stock forecast
        StockService->>StockAPI: get forecast data
        StockAPI-->>StockService: forecast data
    else Top-performing stocks
        StockService->>StockAPI: get top stocks data
        StockAPI-->>StockService: stock data
    else Sector funds
        StockService->>StockAPI: get sector fund data
        StockAPI-->>StockService: companies and prices
    else Recommendations
        StockService->>StockAPI: get analyst recommendations
        StockAPI-->>StockService: recommendation ratings
    end

    StockService-->>System: requested information
    System-->>User: display results
```

<a id="data-flow-diagram"></a>

## Data Flow Diagram

The following DFD illustrates how data moves between the user, system processes, data stores, and the external Sector API.

```mermaid
flowchart LR
    User[User]
    SectorAPI[Sector API]

    subgraph Processes["Stock Market Simulation System"]
        direction TB
        P1([1.0<br/>Sell Share])
        P2([2.0<br/>Invest in Sector])
        P3([3.0<br/>Browse Sector Funds])
        P4([4.0<br/>View Forecast])
        P5([5.0<br/>View Top Performing Stocks])
        P6([6.0<br/>View Stock Recommendations])
        P7([7.0<br/>Fetch Sector Prices])
    end

    D1[("D1 User Portfolio & Balance")]
    D2[("D2 Market & Price Cache")]

    %% User interactions
    User -->|Sell Share of a Sector| P1
    P1 -->|Return Invested Funds| User

    User -->|Invest Funds in Selected Sector| P2
    P2 -->|Available Shares| User

    P2 -->|Updated Holdings & Balance| D1
    P1 -->|Updated Holdings & Balance| D1

    User -->|Selected Sector| P3
    P3 -->|Stocks in this Sector| User

    User -->|Forecast View Request| P4
    P4 -->|Current Forecast| User

    User -->|Top Performing Request| P5
    P5 -->|Top 50 Stocks| User

    User -->|Request Recommendations| P6
    P6 -->|Return Recommendations| User

    %% Data store interactions
    D2 -->|Historical Price Data| P4
    D2 -->|Analyst Recommendations Cache| P6
    D2 -->|Daily Price Changes| P5
    D2 -->|Cached Stock Prices| P3

    %% External API interaction
    P7 -->|Get Current Stock Prices| SectorAPI
    SectorAPI -->|Return Updated Sector Prices| P7
    P7 -->|Updated Prices & Cache| D2
```

<a id="external-apis"></a>

## External APIs

The system uses external providers to retrieve stock market information:

- **Financial Modeling Prep — Stock Quote API**
- **Twelve Data API**
- **Finnhub**

The APIs provide current stock prices, recommendation analytics, and other market data used to display stock information and process simulated investment operations.

<a id="business-logic"></a>

## Business Logic

- **Initial Balance:** Each user starts with `100,000` virtual units. Adding or depositing virtual money is not supported.

- **Buying Shares:** The total cost is based on the latest available stock price multiplied by the requested positive integer quantity. The purchase is completed only if the balance is sufficient.

- **Selling Shares:** A user can sell only shares they own. The sale value is added to the virtual balance.

- **Sector Funds:** Each fund contains major companies from its industry. Investing in a fund means buying **5 shares of every company** included in that fund.

- **Top Performing Stocks:** The system displays the five companies with the highest `priceChange` value returned by the API.

- **Stock Forecast:** The API provides up to 50 companies with the highest change relative to their stock prices.

- **Recommendations:** Analysis of company sector prices over the last 3 months to provide figures that help decide whether to Hold, Buy, or Sell.


---

_This project is a simulation for learning and experimentation. It does not perform real financial transactions._
