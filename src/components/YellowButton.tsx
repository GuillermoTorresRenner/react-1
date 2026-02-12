

const YellowButton = ({ children,  onClick }: { children: React.ReactNode,  onClick: () => void }) => {
  return (
    <div>
      <button style={{backgroundColor:"green"}} onClick={onClick}>
        {children}
      </button>
    </div>
  )
}

export default YellowButton

