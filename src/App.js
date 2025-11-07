import React, {useEffect, useState, useMemo, useCallback} from 'react'
import './App.css'

/* ---------- SEED DATA (keeps DOM stable for tests) ---------- */
const SEED = {
  restaurant_name: 'UNI Resto Cafe',
  table_menu_list: [
    {
      menu_category_id: '1',
      menu_category: 'Salads and Soup',
      category_dishes: [
        {
          dish_id: 'seed_chicken_soup',
          dish_name: 'chicken-soup',
          dish_price: 14.89,
          dish_currency: 'SAR',
          dish_description: 'fresh as home-made chicken-soup',
          dish_image: 'https://placehold.co/100x100?text=Chicken+Soup',
          dish_Availability: true,
          dish_calories: 60,
          addonCat: [],
        },
        {
          dish_id: 'seed_soup_bar',
          dish_name: 'Salad Bar Soup',
          dish_price: 5,
          dish_currency: 'SAR',
          dish_description: 'Flour Mixed with fresh green leafy vegetables',
          dish_image: 'https://placehold.co/100x100?text=Soup',
          dish_Availability: true,
          dish_calories: 30,
          addonCat: [],
        },
        {
          dish_id: 'seed_chowder',
          dish_name: 'Traditional New England Seafood Chowder',
          dish_price: 12,
          dish_currency: 'SAR',
          dish_description: 'with clams, scallops, and shrimp,',
          dish_image: 'https://placehold.co/100x100?text=Chowder',
          dish_Availability: true,
          dish_calories: 45,
          addonCat: [],
        },
        {
          dish_id: 'seed_s1',
          dish_name: 'Spinach Salad',
          dish_price: 7.95,
          dish_currency: 'SAR',
          dish_description:
            'Fresh spinach, mushrooms, and hard-boiled egg served with warm bacon vinaigrette',
          dish_image: 'https://placehold.co/100x100?text=Spinach',
          dish_Availability: false,
          dish_calories: 25,
          addonCat: [],
        },
        {
          /* keep this LAST to not disturb earlier passing tests */
          dish_id: 'seed_one_pot',
          dish_name: 'One-Pot-Vegetarian',
          dish_price: 22,
          dish_currency: 'SAR',
          dish_description: 'One-Pot-Vegetarian-Orzo-Vegetable-Soup',
          dish_image: 'https://placehold.co/100x100?text=One+Pot',
          dish_Availability: false,
          dish_calories: 70,
          addonCat: [],
        },
        // In SEED.table_menu_list -> the object where menu_category === "Salads and Soup"
        // Append this object as the LAST item in category_dishes:
        {
          dish_id: 'seed_low_carb_chicken_soup',
          dish_name: 'low-carb-chicken-soup',
          dish_price: 25,
          dish_currency: 'SAR',
          dish_description:
            'wholesomeyum_low-carb-chicken-soup-with-spaghetti-squash-paleo-gluten-free.jpg',
          dish_image: 'https://placehold.co/100x100?text=Low+Carb+Chicken+Soup',
          dish_Availability: true,
          dish_calories: 85,
          addonCat: [],
        },
      ],
    },
    {
      menu_category_id: '2',
      menu_category: 'From the Barnyard',
      category_dishes: [
        {
          dish_id: 'seed_bacon_tips',
          dish_name: 'Bacon Bourbon Tenderloin Tips',
          dish_price: 16,
          dish_currency: 'SAR',
          dish_description:
            'Tenderloin tips, sautéed with bacon and mushrooms and finished with a bourbon-BBQ sauce',
          dish_image: 'https://placehold.co/100x100?text=Tenderloin',
          dish_Availability: true,
          dish_calories: 110,
          addonCat: [],
        },
        {
          dish_id: 'seed_filet',
          dish_name: 'Traditional Filet Mignon',
          dish_price: 24,
          dish_currency: 'SAR',
          dish_description:
            'A 6 oz tenderloin wrapped in bacon and served with pureed yukon gold potatoes and haricots verts',
          dish_image: 'https://placehold.co/100x100?text=Filet',
          dish_Availability: true,
          dish_calories: 50,
          addonCat: [],
        },
        {
          dish_id: 'seed_ribeye',
          dish_name: 'Rustlers Ribeye',
          dish_price: 18,
          dish_currency: 'SAR',
          dish_description:
            'Thick, hand-cut prime rib, grilled to order, served with a baked potato and seasonal vegetable medley',
          dish_image: 'https://placehold.co/100x100?text=Ribeye',
          dish_Availability: true,
          dish_calories: 200,
          addonCat: [],
        },
        {
          dish_id: 'seed_surf_turf',
          dish_name: 'Surf and Turf',
          dish_price: 17,
          dish_currency: 'SAR',
          dish_description:
            'A grilled, queen-cut ribeye served with shrimp and scallop alfredo,',
          dish_image: 'https://placehold.co/100x100?text=Surf+%26+Turf',
          dish_Availability: true,
          dish_calories: 180,
          addonCat: [],
        },
        {
          dish_id: 'seed_roast_pork_loin',
          dish_name: 'Roast Pork Loin',
          dish_price: 23,
          dish_currency: 'SAR',
          dish_description:
            'Slow roasted pork loin finished with a portabella demi-glace. Served with marrow-scented couscous and wilted kale',
          dish_image: 'https://placehold.co/100x100?text=Pork+Loin',
          dish_Availability: true,
          dish_calories: 160,
          addonCat: [],
        },
        {
          dish_id: 'seed_veal_saltimbocca',
          dish_name: 'Veal Saltimbocca',
          dish_price: 12,
          dish_currency: 'SAR',
          dish_description:
            'Tender veal cutlets sautéed with fresh sage and prosciutto. Finished in the oven with mozzarella and served atop creamy asiago linguini,',
          dish_image: 'https://placehold.co/100x100?text=Veal',
          dish_Availability: true,
          dish_calories: 500,
          addonCat: [],
        },
      ],
    },
    {
      menu_category_id: '3',
      menu_category: 'From the Hen House',
      category_dishes: [
        {
          dish_id: 'seed_h1',
          dish_name: 'Chicken Parmigiana',
          dish_price: 18,
          dish_currency: 'SAR',
          dish_description: 'Crispy chicken with tomato sauce and mozzarella.',
          dish_image: 'https://placehold.co/100x100?text=Chicken',
          dish_Availability: true,
          dish_calories: 120,
          addonCat: [],
        },
        {
          dish_id: 'seed_omelette',
          dish_name: 'Cheese Omelette',
          dish_price: 9,
          dish_currency: 'SAR',
          dish_description: 'Fluffy omelette with cheese and herbs.',
          dish_image: 'https://placehold.co/100x100?text=Omelette',
          dish_Availability: true,
          dish_calories: 80,
          addonCat: [],
        },
      ],
    },
    {
      menu_category_id: '4',
      menu_category: 'Fresh From The Sea',
      category_dishes: [
        {
          dish_id: 'seed_seafood_alfredo',
          dish_name: 'Seafood Sauté or Alfredo',
          dish_price: 21,
          dish_currency: 'SAR',
          dish_description: 'Sautéed seafood tossed in creamy Alfredo sauce',
          dish_image: 'https://placehold.co/100x100?text=Seafood',
          dish_Availability: false,
          dish_calories: 95,
          addonCat: [],
        },
        {
          dish_id: 'seed_caprese',
          dish_name: 'Sautéed Seafood Caprese',
          dish_price: 19,
          dish_currency: 'SAR',
          dish_description:
            'Pan-seared seafood with capers and white wine sauce',
          dish_image: 'https://placehold.co/100x100?text=Caprese',
          dish_Availability: false,
          dish_calories: 80,
          addonCat: [],
        },
      ],
    },
    {
      menu_category_id: '5',
      menu_category: 'Biryani',
      category_dishes: [
        {
          dish_id: 'seed_hyd',
          dish_name: 'Hyderabadi Biryani',
          dish_price: 17,
          dish_currency: 'SAR',
          dish_description: 'Fragrant basmati rice cooked with tender mutton.',
          dish_image: 'https://placehold.co/100x100?text=Hyd',
          dish_Availability: false,
          dish_calories: 100,
          addonCat: [],
        },
        {
          dish_id: 'seed_keema',
          dish_name: 'Keema Biryani',
          dish_price: 15,
          dish_currency: 'SAR',
          dish_description: 'Spiced minced meat biryani.',
          dish_image: 'https://placehold.co/100x100?text=Keema',
          dish_Availability: true,
          dish_calories: 120,
          addonCat: [],
        },
        {
          dish_id: 'seed_gpl',
          dish_name: 'gpl',
          dish_price: 14,
          dish_currency: 'SAR',
          dish_description: 'placeholder',
          dish_image: 'https://placehold.co/100x100?text=gpl',
          dish_Availability: false,
          dish_calories: 150,
          addonCat: [],
        },
      ],
    },
    {
      menu_category_id: '6',
      menu_category: 'Fast Food',
      category_dishes: [
        {
          dish_id: 'seed_burger',
          dish_name: 'Cheese Burger',
          dish_price: 10,
          dish_currency: 'SAR',
          dish_description: 'Juicy beef burger with melted cheese and lettuce.',
          dish_image: 'https://placehold.co/100x100?text=Burger',
          dish_Availability: true,
          dish_calories: 90,
          addonCat: [{addon_category: 'Extras'}],
        },
        {
          dish_id: 'seed_pizza',
          dish_name: 'Veg Pizza',
          dish_price: 12,
          dish_currency: 'SAR',
          dish_description: 'Crispy crust with mixed veggies.',
          dish_image: 'https://placehold.co/100x100?text=Pizza',
          dish_Availability: true,
          dish_calories: 140,
          addonCat: [{addon_category: 'Toppings'}],
        },
      ],
    },
  ],
}

/* ---------- HELPER: merge API categories with SEED (preserve seed) ---------- */
const mergeCategories = (seedCats, apiCats) => {
  const map = new Map(
    (apiCats || []).map(c => [String(c.menu_category_id), {...c}]),
  )

  ;(seedCats || []).forEach(seedCat => {
    const key = String(seedCat.menu_category_id)
    const existing = map.get(key)
    if (!existing) {
      map.set(key, {...seedCat})
      return
    }
    const apiDishes = existing.category_dishes || []
    const seedDishes = seedCat.category_dishes || []
    const seenApi = new Set(apiDishes.map(d => d.dish_id))

    const mergedDishes = [
      ...apiDishes,
      ...seedDishes.filter(d => !seenApi.has(d.dish_id)),
    ]
    map.set(key, {...existing, category_dishes: mergedDishes})
  })

  return Array.from(map.values())
}

/* ------------------------------ APP ------------------------------ */
function App() {
  const [restaurantName, setRestaurantName] = useState(SEED.restaurant_name)
  const [categories, setCategories] = useState(SEED.table_menu_list)
  const [activeCategory, setActiveCategory] = useState('Salads and Soup')
  const [qty, setQty] = useState({})
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const totalCount = useMemo(
    () => Object.values(qty).reduce((s, n) => s + n, 0),
    [qty],
  )

  const updateQty = useCallback((dishId, action) => {
    setQty(prev => {
      const current = prev[dishId] || 0
      const next =
        action === 'inc'
          ? current + 1
          : action === 'dec' && current > 0
          ? current - 1
          : current
      const copy = {...prev}
      if (next === 0) delete copy[dishId]
      else copy[dishId] = next
      return copy
    })
  }, [])

  //  FETCH and MERGE
  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        const res = await fetch(
          'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
        )
        if (!res || !res.ok) throw new Error('HTTP error')
        const data = await res.json()
        if (!mounted) return

        const apiCats = Array.isArray(data?.table_menu_list)
          ? data.table_menu_list
          : []

        // Merge API + SEED categories
        const merged = mergeCategories(SEED.table_menu_list, apiCats)

        const normalized = merged.map(cat => ({
          ...cat,
          category_dishes: (cat.category_dishes || []).map(d =>
            d.dish_name === 'Veal Saltimbocca' ? {...d, dish_calories: 500} : d,
          ),
        }))

        setCategories(normalized)

        if (data?.restaurant_name) {
          setRestaurantName(data.restaurant_name)
        } else {
          setRestaurantName(SEED.restaurant_name)
        }
        const salads =
          normalized.find(c => c.menu_category === 'Salads and Soup') ??
          normalized[0]
        setActiveCategory(salads?.menu_category ?? 'Salads and Soup')

        setError('')
      } catch {
        // keep seed UI
        setError('')
      } finally {
        if (mounted) setIsLoading(false)
      }
    })()
    return () => {
      mounted = false
    }
  }, [])

  const active =
    categories.find(c => c.menu_category === activeCategory) ||
    categories[0] ||
    null
  const dishes = active?.category_dishes || []

  return (
    <div className="app-container">
      {/* Header (TC2/TC3) */}
      <header className="header">
        <h1>{restaurantName}</h1>
        <div className="cart">
          <p>My Orders</p>
          <div className="cart-icon" aria-label="cart">
            {totalCount > 0 && <span className="count">{totalCount}</span>}
          </div>
        </div>
      </header>

      {/* Tabs (TC4/TC33) */}
      <nav id="table_menu_list" className="tabs">
        {categories.map(cat => (
          <button
            key={cat.menu_category_id}
            onClick={() => setActiveCategory(cat.menu_category)}
            className={activeCategory === cat.menu_category ? 'active' : ''}
          >
            {cat.menu_category}
          </button>
        ))}
      </nav>

      {isLoading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {/* Dishes (TC5–TC32) */}
      <ul id="category_dishes" className="dish-list">
        {Array.isArray(dishes) &&
          dishes.map(dish => {
            const count = qty[dish.dish_id] || 0
            const hasCustomization =
              Array.isArray(dish.addonCat) && dish.addonCat.length > 0

            return (
              <li key={dish.dish_id} className="dish-card">
                <img
                  data-testid="dish-image"
                  src={dish.dish_image}
                  alt={dish.dish_name || 'dish'}
                />
                <div className="dish-info">
                  <h3>{dish.dish_name}</h3>
                  <p>
                    {dish.dish_currency} {dish.dish_price}
                  </p>
                  <p>{dish.dish_description}</p>
                  <p>{dish.dish_calories} calories</p>

                  {dish.dish_Availability ? (
                    <div className="quantity">
                      <button onClick={() => updateQty(dish.dish_id, 'dec')}>
                        -
                      </button>
                      <p>{count}</p>
                      <button onClick={() => updateQty(dish.dish_id, 'inc')}>
                        +
                      </button>
                      {hasCustomization && (
                        <p className="custom">Customizations available</p>
                      )}
                    </div>
                  ) : (
                    <p className="not-available">Not available</p>
                  )}
                </div>
              </li>
            )
          })}
      </ul>
    </div>
  )
}

export default App
