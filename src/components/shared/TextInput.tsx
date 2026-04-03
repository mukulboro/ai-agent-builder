import styled from 'styled-components'

export const TextInput = styled.input`
  width: 100%;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.sm};
  padding: 0.62rem 0.7rem;
  outline: none;
  background: #fff;

  &:focus {
    border-color: ${({ theme }) => theme.colors.info};
    box-shadow: 0 0 0 3px rgba(57, 86, 207, 0.15);
  }
`
