"use client";

"use client";

import { useState } from "react";

const PIZZA_TOPPINGS = [
  "Mozzarella", "Pepperoni", "Mushrooms", "Bell Peppers", "Onions",
  "Black Olives", "Jalapeños", "Bacon", "Sausage", "Spinach",
  "Tomatoes", "Artichoke Hearts", "Sun-dried Tomatoes", "Pineapple", "Anchovies",
];

const SALAD_INGREDIENTS = [
  "Romaine Lettuce", "Cherry Tomatoes", "Cucumbers", "Red Onion",
  "Croutons", "Feta Cheese", "Kalamata Olives", "Carrots", "Avocado", "Corn",
];

const DRESSINGS = ["Ranch", "Caesar", "Balsamic Vinaigrette"];

function toggle(list, item, max) {
  if (list.includes(item)) return list.filter(x => x !== item);
  if (list.length < max) return [...list, item];
  return list;
}

export default function Home() {
  const [name, setName]           = useState("");
  const [yob, setYob]             = useState("");
  const [inUS, setInUS]           = useState(false);
  const [zip, setZip]             = useState("");
  const [password, setPassword]   = useState("");
  const [food, setFood]           = useState("");
  const [toppings, setToppings]   = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [dressing, setDressing]   = useState("");
  const [errors, setErrors]       = useState({});
  const [submitted, setSubmitted] = useState(false);

  const currentYear = new Date().getFullYear();

  function handleFoodChange(val) {
    setFood(val);
    setToppings([]);
    setIngredients([]);
    setDressing("");
  }

  function validate() {
    const e = {};

    if (!name.trim()) e.name = "Name is required.";
    else if (name.trim().length < 3) e.name = "Name must be at least 3 characters.";

    if (!yob.trim()) e.yob = "Year of birth is required.";
    else if (!/^\d+$/.test(yob)) e.yob = "Must be a number.";
    else {
      const year = Number(yob);
      if (year <= 0) e.yob = "Year of birth must be vaild.";
      else if (year <= 1900 || year >= currentYear)
        e.yob = `Must be between 1901 and ${currentYear - 1}.`;
    }

    if (inUS && !/^\d{5}$/.test(zip)) e.zip = "ZIP must be exactly 5 digits.";

    if (!password) e.password = "Password is required.";
    else if (password.length < 8) e.password = "Password must be at least 8 characters.";

    if (!food) e.food = "Please select a food preference.";

    if (food === "pizza" && toppings.length === 0)
      e.toppings = "Select at least one topping.";

    if (food === "salad") {
      if (ingredients.length < 3) e.ingredients = "Select between 3 and 6 ingredients.";
      if (!dressing) e.dressing = "Please select a dressing.";
    }

    return e;
  }

  function handleSubmit() {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="page">
        <div className="accepted">
          <div className="check-icon"></div>
          <h1>Accepted!</h1>
          <p>Thanks, <strong>{name}</strong>! Your registration is complete.</p>
          {food === "pizza" && <p><strong>Toppings:</strong> {toppings.join(", ")}</p>}
          {food === "salad" && <>
            <p><strong>Ingredients:</strong> {ingredients.join(", ")}</p>
            <p><strong>Dressing:</strong> {dressing}</p>
          </>}
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="header">
        <h1>Food Delivery Sign-Up</h1>
        <p>Register below to get a pizza or salad delivered!</p>
      </div>

      <div className="form">

        {/* Name */}
        <div className="field">
          <label htmlFor="name">Full Name <span className="req">*</span></label>
          <input id="name" type="text" value={name} placeholder="Your full name"
            onChange={e => setName(e.target.value)}
            className={errors.name ? "input-err" : ""} />
          {errors.name && <span className="error-msg">{errors.name}</span>}
        </div>

        {/* Year of Birth */}
        <div className="field">
          <label htmlFor="yob">Year of Birth <span className="req">*</span></label>
          <input id="yob" type="text" inputMode="numeric" value={yob}
            placeholder="e.g. 1990" maxLength={4}
            onChange={e => setYob(e.target.value)}
            className={errors.yob ? "input-err" : ""} />
          {errors.yob && <span className="error-msg">{errors.yob}</span>}
        </div>

        {/* US Checkbox */}
        <div className="field">
          <label className="check-label">
            <input type="checkbox" checked={inUS}
              onChange={e => { setInUS(e.target.checked); setZip(""); }} />
            Do you live in the United States?
          </label>
        </div>

        {/* ZIP Code */}
        {inUS && (
          <div className="field">
            <label htmlFor="zip">ZIP Code <span className="req">*</span></label>
            <input id="zip" type="text" inputMode="numeric" value={zip}
              placeholder="5-digit ZIP" maxLength={5}
              onChange={e => setZip(e.target.value)}
              className={errors.zip ? "input-err" : ""} />
            {errors.zip && <span className="error-msg">{errors.zip}</span>}
          </div>
        )}

        {/* Password */}
        <div className="field">
          <label htmlFor="password">Password <span className="req">*</span></label>
          <input id="password" type="password" value={password}
            placeholder="At least 8 characters" autoComplete="new-password"
            onChange={e => setPassword(e.target.value)}
            className={errors.password ? "input-err" : ""} />
          {errors.password && <span className="error-msg">{errors.password}</span>}
        </div>

        {/* Food Preference */}
        <div className="card">
          <p className="card-title">Preferred Food <span className="req">*</span></p>
          <div className="radio-group">
            {["pizza", "salad", "neither"].map(opt => (
              <label key={opt} className="check-label">
                <input type="radio" name="food" value={opt}
                  checked={food === opt} onChange={() => handleFoodChange(opt)} />
                {opt.charAt(0).toUpperCase() + opt.slice(1)}
              </label>
            ))}
          </div>
          {errors.food && <span className="error-msg">{errors.food}</span>}
        </div>

        {/* Pizza Toppings */}
        {food === "pizza" && (
          <div className="card">
            <p className="card-title">Pizza Toppings <span className="hint">(choose 1–5)</span></p>
            <div className="check-grid">
              {PIZZA_TOPPINGS.map(t => (
                <label key={t} className="check-label">
                  <input type="checkbox" checked={toppings.includes(t)}
                    disabled={!toppings.includes(t) && toppings.length >= 5}
                    onChange={() => setToppings(toggle(toppings, t, 5))} />
                  {t}
                </label>
              ))}
            </div>
            {errors.toppings && <span className="error-msg">{errors.toppings}</span>}
          </div>
        )}

        {/* Salad Customization */}
        {food === "salad" && (
          <div className="card">
            <p className="card-title">Salad Customization</p>
            <p className="sub-label">Ingredients <span className="hint">(choose 3–6)</span></p>
            <div className="check-grid">
              {SALAD_INGREDIENTS.map(t => (
                <label key={t} className="check-label">
                  <input type="checkbox" checked={ingredients.includes(t)}
                    disabled={!ingredients.includes(t) && ingredients.length >= 6}
                    onChange={() => setIngredients(toggle(ingredients, t, 6))} />
                  {t}
                </label>
              ))}
            </div>
            {errors.ingredients && <span className="error-msg">{errors.ingredients}</span>}
            <p className="sub-label">Dressing <span className="hint">(choose exactly one)</span></p>
            <div className="radio-group">
              {DRESSINGS.map(d => (
                <label key={d} className="check-label">
                  <input type="radio" name="dressing" value={d}
                    checked={dressing === d} onChange={() => setDressing(d)} />
                  {d}
                </label>
              ))}
            </div>
            {errors.dressing && <span className="error-msg">{errors.dressing}</span>}
          </div>
        )}
        {Object.keys(errors).length > 0 && (
          <p className="summary-error">Please fix the errors above before submitting.</p>
        )}

        <button className="btn" onClick={handleSubmit}>Submit Registration</button>
      </div>
    </div>
  );
}