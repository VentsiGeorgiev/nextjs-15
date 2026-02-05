function Card({ children }: { children: React.ReactNode }) {
  const cardStyle = {
    padding: '100px',
    margin: '10px',
    border: '1px solid #ddd',
    maxWidth: '100px',
  }
  return <div style={cardStyle}>{children}</div>
}
export default Card
