import styled from 'styled-components';

export const ButtonStyled = styled.button<{
  color?: 'beige' | 'blue' | 'green';
  margin?: string;
}>`
font-size: 19px;
margin: ${({ margin }) => margin || '1em 0 0 0'};
width: 100%;
max-width: 250px;
height: 40px;
border: 0px;
border-radius: 5px;
color: ${({ color }) => (color === 'beige' ? 'var(--black)' : 'var(--gray2)')};
background-color: ${({ color }) => (color === 'beige' ? 'var(--gray2)' : 'var(--blue1)')};
cursor: pointer;
transition: box-shadow 0.2s ease, transform 0.2s ease;

&:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); 
}

&:active {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  transform: translateY(2px);
}

&.button_black {
  color: var(--black);
  background-color: var(--gray2);
}
`;
