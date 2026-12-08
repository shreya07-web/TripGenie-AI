
import { useState } from 'react'
import { generateItinerary } from './itinerary'

function Planner() {
  const [destination, setDestination] = useState('')
  const [days, setDays] = useState(3)
  const [travellers, setTravellers] = useState(2)
  const [budget, setBudget] = useState(15000)
  const [interests, setInterests] = useState<string[]>([])

  const [plan, setPlan] = useState<
    ReturnType<typeof generateItinerary> | null
  >(null)

  const interestOptions = [
    'Nature',
    'Adventure',
    'Beaches',
    'Culture',
    'Food',
    'Shopping',
  ]

  function toggleInterest(item: string) {
    setInterests((previous) =>
      previous.includes(item)
        ? previous.filter((value) => value !== item)
        : [...previous, item]
    )
    setPlan(null)
  }

  function generatePlan() {
    if (!destination.trim()) {
      alert('Please enter a destination!')
      return
    }

    if (
      !Number.isInteger(days) ||
      days < 1 ||
      !Number.isInteger(travellers) ||
      travellers < 1 ||
      !Number.isFinite(budget) ||
      budget <= 0
    ) {
      alert('Please enter valid trip details!')
      return
    }

    const generated = generateItinerary({
      destination: destination.trim(),
      days,
      travellers,
      budget,
      interests,
    })

    setPlan(generated)
  }

  return (
    <div className="planner-page">
      <div className="planner-heading">
        <p className="tagline">✦ SMART TRAVEL PLANNING</p>
        <h1>Plan your next adventure</h1>
        <p>
          Tell us what you love. We'll help organize your trip.
        </p>
      </div>

      <div className="planner-form">
        <label htmlFor="destination">
          Where do you want to go?
        </label>

        <input
          id="destination"
          type="text"
          value={destination}
          onChange={(e) => {
            setDestination(e.target.value)
            setPlan(null)
          }}
          placeholder="Enter any city or country..."
        />

        <div className="planner-row">
          <div>
            <label htmlFor="days">Number of days</label>
            <input
              id="days"
              type="number"
              min="1"
              value={days}
              onChange={(e) => {
                setDays(Number(e.target.value))
                setPlan(null)
              }}
            />
          </div>

          <div>
            <label htmlFor="travellers">
              Number of travellers
            </label>
            <input
              id="travellers"
              type="number"
              min="1"
              value={travellers}
              onChange={(e) => {
                setTravellers(Number(e.target.value))
                setPlan(null)
              }}
            />
          </div>
        </div>

        <label htmlFor="budget">
          Total trip budget (₹)
        </label>

        <input
          id="budget"
          type="number"
          min="1"
          value={budget}
          onChange={(e) => {
            setBudget(Number(e.target.value))
            setPlan(null)
          }}
        />

        <label>What interests you?</label>

        <div className="interest-options">
          {interestOptions.map((item) => (
            <button
              type="button"
              key={item}
              className={
                interests.includes(item) ? 'selected' : ''
              }
              onClick={() => toggleInterest(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="generate-button"
          onClick={generatePlan}
        >
          ✨ Generate My Trip
        </button>

        {plan && (
          <div className="plan-result">
            <h2>🎉 Your Trip Plan</h2>

            <p>
              <strong>Destination:</strong> {destination}
            </p>

            <p>
              <strong>Duration:</strong> {days} days
            </p>

            <p>
              <strong>Travellers:</strong> {travellers}
            </p>

            <p>
              <strong>Your budget:</strong>{' '}
              ₹{budget.toLocaleString('en-IN')}
            </p>

            <h3>{plan.message}</h3>

            {!plan.affordable && (
              <div className="budget-suggestion">
                <h3>💡 Let's adjust your budget!</h3>

                <p>
                  Your current budget is ₹
                  {budget.toLocaleString('en-IN')}.
                </p>

                <p>
                  Recommended estimated budget:
                  <strong>
                    {' '}₹{plan.estimatedTotal.toLocaleString('en-IN')}
                  </strong>
                </p>

                <button
                  type="button"
                  className="generate-button"
                  onClick={() => {
                    setBudget(plan.estimatedTotal)

                    const updatedPlan = generateItinerary({
                      destination,
                      days,
                      travellers,
                      budget: plan.estimatedTotal,
                      interests,
                    })

                    setPlan(updatedPlan)
                  }}
                >
                  Increase Budget & Generate Trip →
                </button>
              </div>
            )}

            <p>
              <strong>Estimated total:</strong>{' '}
              ₹{plan.estimatedTotal.toLocaleString('en-IN')}
            </p>

            <p>
              <strong>Cost per person:</strong>{' '}
              ₹{plan.costPerPerson.toLocaleString('en-IN')}
            </p>

            {plan.affordable && (
              <>
                <h2>📅 Your Day-wise Itinerary</h2>

                {plan.dailyPlans.map((day) => (
                  <div className="daily-plan" key={day.day}>
                    <h3>
                      📍 Day {day.day}: {day.title}
                    </h3>

                    {day.activities.length > 0 ? (
                      <>
                        <p>
                          <strong>Places to visit:</strong>
                        </p>

                        <div className="place-list">
                          {day.activities.map((place, index) => (
                            <div className="place-item" key={place}>
                              <span>{index + 1}.</span>
                              <strong>{place}</strong>
                            </div>
                          ))}
                        </div>

                        <a
                          className="map-button"
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                            day.activities.join(', ') + ', ' + destination
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          🗺️ View Day {day.day} Places on Google Maps
                        </a>
                      </>
                    ) : (
                      <p>
                        We don't have curated place recommendations
                        for this day yet. Please explore local
                        attractions for {destination}.
                      </p>
                    )}

                    <p>
                      <strong>Estimated daily cost:</strong>{' '}
                      ₹{day.estimatedCost.toLocaleString('en-IN')}
                    </p>
                  </div>
                ))}

                <div className="map-actions">
                  <h3>🏨 Find Accommodation</h3>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      'hotels and stays in ' + destination
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="map-button"
                  >
                    Find Nearby Hotels & Stays
                  </a>
                </div>
              </>
            )}

            {!plan.affordable && (
              <p>
                Try increasing your budget or reducing the
                number of travel days or travellers.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default Planner
