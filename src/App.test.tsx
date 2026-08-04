import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('agriculture simulation', () => {
  it('renders the complete initial scenario and ledger', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /what makes a promise valuable/i })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'The harvest' })).toBeVisible()
    expect(screen.getByText('100', { selector: '.alice-food b' })).toBeVisible()
    expect(screen.getByText('Resources conserved')).toBeVisible()
  })

  it('walks the productive branch through redemption', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Go to The note is redeemed' }))
    expect(screen.getByRole('heading', { name: 'The note is redeemed' })).toBeVisible()
    expect(screen.getByText('REDEEMED')).toBeVisible()
    expect(screen.getByText('52', { selector: '.alice-food b' })).toBeVisible()
    expect(screen.getByText('14', { selector: '.bob-food b' })).toBeVisible()
  })

  it('shows default when borrowed value is consumed', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /consume it/i }))
    await user.click(screen.getByRole('button', { name: 'Go to The note defaults' }))
    expect(screen.getByRole('heading', { name: 'The note defaults' })).toBeVisible()
    expect(screen.getByText('Unsupported claim')).toBeVisible()
    expect(screen.getByText('22', { selector: '.note b' })).toBeVisible()
    expect(screen.getByText('UNPLANTED FIELD')).toBeVisible()
  })

  it('opens and closes the assumptions inspector', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /inspect assumptions/i }))
    expect(screen.getByRole('heading', { name: 'Assumptions' })).toBeVisible()
    expect(screen.getByText(/repayment requires existing goods/i)).toBeVisible()
    await user.click(screen.getByRole('button', { name: '×' }))
    expect(screen.queryByRole('heading', { name: 'Assumptions' })).not.toBeInTheDocument()
  })
})
