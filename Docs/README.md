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
| **Stock API** | Supplies current prices and market data to the system.                   |

<a id="use-cases"></a>

## Use Cases

The following diagram summarizes the main interactions available to the user.

```mermaid
flowchart LR
    User([User])
    StockAPI([Stock API])

    subgraph SMS["Stock Exchange"]
        direction TB
        UpdateBalance([Update Balance])
        Buy([Buy Company Stock])
        Invest([Invest in Sector Fund])
        Sell([Sell Owned Shares])
        Top([View Top Performing Stocks])
        Funds([Browse Sector Funds])
        Recs([View Stock Recommendations])
        Forecast([View Stock Forecast])
        Fetch([Fetch Current Prices])
    end

    User --- Buy
    User --- Invest
    User --- Sell
    User --- Top
    User --- Funds
    User --- Recs

    Buy -.->|"«include»"| UpdateBalance
    Invest -.->|"«include»"| UpdateBalance
    Sell -.->|"«include»"| UpdateBalance
    Top -.->|"«include»"| Fetch
    Forecast -.->|"«extend»"| Buy
    Funds -.->|"«extend»"| Top

    Fetch --- StockAPI
    Recs --- StockAPI
```

<a id="system-design"></a>

## System Design

The class diagram below gives a simplified view of the system's main classes and their relationships.

```mermaid
---
config:
  layout: elk
---
classDiagram
    direction LR

    class StockForecast {
        + forecastId:int
        + currentPrice: double
        + displayForecast() void
    }

    class StockAPI {
        + fetchCurrentPrice() List~StockPrice~
    }

    class Stock {
        + stockId: int
        + companyName: string
        +getTopPerformingStocks() void
    }

    class StockPrice {
        + priceId: int
        + price: double
        + recordedAt: Date
    }

    class User {
        - userId: int
        - name: string
        - email: string
        + balance: double
        + updateBalance(amount: double) void
        + buyStock(stock: Stock, quantity: int) void
        + sellShares(stock: Stock, quantity) void
        + investInFund(fund: SectorFund, amount: double) void
        + viewBalance-BasedRecommendations() List~Stock~
    }

    class StockTransaction {
        + transactionId: int
        + type: string
        + quantity: int
        + price: double
        + date: Date
    }

    class ShareHolding {
        + holdingId: int
        + quantity: int
        + averagePrice: double
    }

    class SectorFund {
        + fundId: int
        + name: string
        + sector: string
        + currentValue: double
    }

    class FundInvestment {
        + investmentId: int
        + amount: double
        + investmentDate: Date
    }

    StockForecast "0..*" -- "1" Stock
    Stock "1" *-- "0..*" StockPrice
    Stock "1" *-- "0..*" StockTransaction
    Stock "1" -- "0..*" ShareHolding
    User "1" -- "0..*" StockTransaction
    User "1" -- "0..*" ShareHolding
    User "1" -- "0..*" FundInvestment
    SectorFund "1" -- "0..*" FundInvestment
    StockAPI ..> StockPrice : fetches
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
    participant SS as Stock Service
    participant API as Stock API
    participant BS as Balance Service

    User->>SS: buy stock(company, quantity)
    SS->>API: get current price(company)
    API-->>SS: return stock price
    SS->>SS: calculate total price
    SS->>BS: check balance
    BS-->>SS: return balance

    alt success
        SS->>BS: update balance
        SS-->>User: successful process
    else fail
        SS-->>User: fail process
    end
```

### 3. Selling Owned Shares

```mermaid
sequenceDiagram
    actor User
    participant SS as Stock Service
    participant API as Stock API
    participant BS as Balance Service

    User->>SS: sellShares(company, quantity)
    SS->>API: get current price(company)
    API-->>SS: return stock price
    SS->>SS: calculate total price
    SS->>BS: update balance
    SS-->>User: successful process
```

### 4. Sector Fund Investment

```mermaid
sequenceDiagram
    actor User
    participant SS as Stock Service
    participant API as Stock API
    participant BS as Balance Service

    User->>SS: invest in fund(fund, amount)
    SS->>API: get current price(company)
    API-->>SS: return stock price
    SS->>SS: calculate total price
    SS->>BS: check balance
    BS-->>SS: return balance

    alt success
        SS->>BS: update balance
        SS-->>User: successful process
    else fail
        SS-->>User: fail process
    end
```

### 5. Market Information and Recommendations

```mermaid
sequenceDiagram
    actor User
    participant SS as Stock Service
    participant API as Stock API
    participant AA as Analysis API

    alt view stock forecast
        User->>SS: Forecast(company)
        SS->>API: get price
        API-->>SS: return price
        SS-->>User: display Forecast
    else view top performing
        User->>SS: Top Stocks
        SS->>API: get Top Stocks price
        API-->>SS: return price
        SS-->>User: display top stocks
    else Browse Sector Funds
        User->>SS: browse Sector Funds
        SS->>API: get Sector Funds prices
        API-->>SS: return price
        SS-->>User: display Sector funds
    else View Recommendations
        User->>SS: Recommendation
        SS->>AA: get recommendation data
        AA-->>SS: return analyst ratings (Buy / Hold / Sell)
        SS-->>User: Recommendation
    end
```

<a id="data-flow-diagram"></a>

## Data Flow Diagram

The following DFD illustrates how data moves between the user, system processes, data stores, and the external Sector API.

```mermaid
---
config:
  layout: elk
---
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