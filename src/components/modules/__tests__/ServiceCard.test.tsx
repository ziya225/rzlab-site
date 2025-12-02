import { render } from '@testing-library/react'
import { ServiceCard } from '@/components/modules/ServiceCard'
import type { Service } from '@/types/content'

const mockService: Service = {
  id: 'test',
  title: 'Test Service',
  description: 'Proof that the service card renders content correctly.',
  deliverables: ['Deliverable A', 'Deliverable B'],
}

describe('ServiceCard', () => {
  it('renders title, description, and deliverables', () => {
    const { getByText } = render(<ServiceCard service={mockService} />)

    expect(getByText(/Test Service/)).toBeInTheDocument()
    expect(
      getByText(/Proof that the service card renders content correctly./),
    ).toBeInTheDocument()
    mockService.deliverables.forEach((deliverable) => {
      expect(getByText(deliverable)).toBeInTheDocument()
    })
  })
})
