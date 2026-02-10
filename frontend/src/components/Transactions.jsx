function Transactions({ transactions }) {
  return (
    <section className="transactions-section">
      {transactions.map((t, index) => (
        <TransactionItem transaction={t} key={index} rank={index + 1} />
      ))}
    </section>
  );
}

export default Transactions;

function TransactionItem({ transaction: { type, price, date, refId }, rank }) {
  const formatDate = (Id) => {
    return new Date(Id).toLocaleDateString("en-US");
  };
  const getTypeColor = (type) => {
    return type === "deposit" ? "#2e7d32" : "#d32f2f";
  };
  const getTypeText = (type) => {
    return type === "deposit" ? "Deposit" : "Withdraw";
  };
  return (
    <div className="transaction-item">
      <div className="transaction-content">
        <div className="transaction-main">
          <div
            className="transaction-type"
            style={{ color: getTypeColor(type) }}
          >
            {getTypeText(type)}
          </div>
          <div className="transaction-price">{price} IRR</div>
        </div>

        <div className="transaction-details">
          <div className="detail">
            <span className="detail-label">Date:</span>
            <span className="detail-value">{formatDate(date)}</span>
          </div>
          <div className="detail">
            <span className="detail-label">Ref ID:</span>
            <span className="detail-value">{refId}</span>
          </div>
          <div className="detail">
            <span className="detail-label">Rank:</span>
            <span className="detail-value">#{rank}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
