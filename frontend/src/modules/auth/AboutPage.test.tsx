import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AboutPage } from './AboutPage';

describe('AboutPage', () => {
  it('presenta el propósito, las instituciones y los créditos académicos', () => {
    render(<MemoryRouter initialEntries={['/acerca-de']}><AboutPage /></MemoryRouter>);

    expect(screen.getByRole('heading', { name: 'Propósito del proyecto' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver el código del proyecto' })).toHaveAttribute(
      'href', 'https://github.com/Andres-back/xcalificator-codigo-fuente',
    );
    const context = within(screen.getByRole('region', { name: 'Contexto académico' }));
    expect(context.getByRole('img', { name: 'Logo de UniPutumayo' })).toHaveAttribute('src', '/branding/uniputumayo.png');
    expect(context.getByRole('img', { name: 'Logo del Grupo de Investigación VirtuaLab' })).toHaveAttribute('src', '/branding/virtualab.png');
    expect(context.getByRole('link', { name: 'Sitio de UniPutumayo' })).toHaveAttribute('href', 'https://itp.edu.co/ITP2022/');
    expect(context.getByRole('link', { name: 'Sitio de VirtuaLab' })).toHaveAttribute('href', 'https://virtualabitp.wordpress.com/');

    const team = within(screen.getByRole('region', { name: 'Equipo del proyecto' }));
    expect(team.getByText('Autores').parentElement).toHaveTextContent('Daniel Felipe Mora Rosas');
    expect(team.getByText('Autores').parentElement).toHaveTextContent('Samir Andrés Ardila');
    expect(team.getByText('Asesor del trabajo de grado').parentElement).toHaveTextContent('Jhoni Ricardo Cerón Chaves');
  });
});
