const variants = {
  primary: 'text-[#6846E9]',
}

const sizes = {
  big: 'text-4xl',
  small: 'text-xl',
}

const Heading = ({ variant = 'primary', size = 'big', children }) => {
  return (
    <h1 className={`font-bold ${sizes[size]} ${variants[variant]}`}>
      {children}
    </h1>
  )
}

export default Heading