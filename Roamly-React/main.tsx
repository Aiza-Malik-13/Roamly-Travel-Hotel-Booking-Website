import { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  MountainSnow,
  Heart,
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
  Users,
  Search,
  ArrowLeft,
  ArrowRight,
  Star,
  X,
  Check,
  Compass,
  Globe2,
  Printer,
  ArrowUpRight,
  Scale,
} from "lucide-react";
import "@fontsource-variable/dm-sans";
import "./style.css";
import {
  hotels,
  places,
  countries,
  photos,
  date,
  quote,
  type Search as Query,
} from "./travel.ts";
const img = (n: number) => "/images/" + (n === 1 ? "hero" : n) + ".jpg";
const money = (n: number) => "PKR " + n.toLocaleString("en-US");
const initial: Query = { city: "", start: date(7), end: date(10), guests: 2 };
type Trip = Query & {
  hotel: number;
  suite: boolean;
  ref: string;
  total: number;
  cancelled: boolean;
};
function useLocal<T>(key: string, init: T) {
  const [v, set] = useState<T>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? "null") ?? init;
    } catch {
      return init;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch {}
  }, [v, key]);
  return [v, set] as const;
}
function App() {
  const [form, F] = useState(initial),
    [q, Q] = useState(initial),
    [page, P] = useState(0),
    [slide, H] = useState(0),
    [saved, S] = useLocal<number[]>("roamSaved", []),
    [trips, T] = useLocal<Trip[]>("roamTrips", []),
    [compare, C] = useState<number[]>([]),
    [pool, B] = useState(false),
    [budget, U] = useState(65000),
    [sort, O] = useState("Recommended"),
    [selected, I] = useState(0),
    [suite, A] = useState(false),
    [modal, M] = useState(""),
    [err, E] = useState(""),
    [ref, R] = useState("");
  const strip = useRef<HTMLDivElement>(null),
    list = useRef<HTMLElement>(null),
    dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (modal) {
      dialog.current?.showModal();
      dialog.current?.scrollTo(0, 0);
    } else dialog.current?.close();
  }, [modal]);
  const hero = [5, 0, 2][slide],
    h = hotels[selected],
    bill = quote(selected, q, suite),
    receipt = trips.find((t) => t.ref === ref);
  const filtered = hotels
    .filter(
      (x) =>
        (page === 1 ? saved.includes(x.id) : !q.city || x.city === q.city) &&
        (!pool || x.pool) &&
        x.rate <= budget,
    )
    .sort((a, b) =>
      sort === "Lowest price"
        ? a.rate - b.rate
        : sort === "Top rated"
          ? b.rating - a.rating
          : 0,
    );
  function reset() {
    B(false);
    U(65000);
    O("Recommended");
  }
  function nav(i: number) {
    P(i);
    reset();
    E("");
    if (!i) {
      F(initial);
      Q(initial);
    }
    window.scrollTo({ top: 0 });
  }
  function find(city = form.city) {
    const s = { ...form, city };
    try {
      quote(0, s, false);
    } catch {
      E("Select a stay of 1–30 nights starting today or later.");
      window.scrollTo(0, 200);
      return;
    }
    E("");
    F(s);
    Q(s);
    reset();
    P(3);
    requestAnimationFrame(() =>
      list.current?.scrollIntoView({ behavior: "smooth" }),
    );
  }
  function open(id: number) {
    I(id);
    A(false);
    M("Hotel details");
  }
  function toggle(ids: number[], i: number) {
    return ids.includes(i) ? ids.filter((x) => x !== i) : [...ids, i];
  }
  function confirmBooking() {
    const ref = "RM-" + crypto.randomUUID().slice(0, 8).toUpperCase();
    T([
      {
        ...q,
        city: h.city,
        hotel: selected,
        ref,
        total: bill.total,
        suite,
        cancelled: false,
      },
      ...trips,
    ]);
    R(ref);
    M("Demo booking confirmed");
  }
  function ticket(t: Trip) {
    return (
      <div className="ticket">
        <img src={img(hotels[t.hotel].pic)} alt="" />
        <div>
          <small>
            {t.cancelled ? "Cancelled" : "Demo reservation"} · {t.ref}
          </small>
          <h3>{hotels[t.hotel].name}</h3>
          <p>
            {t.city} · {t.start} → {t.end}
          </p>
          <p>
            {t.guests} guest(s) · {t.suite ? "Family suite" : "Classic room"} ·{" "}
            {Math.ceil(t.guests / (t.suite ? 4 : 2))} room(s)
          </p>
          <b>{money(t.total)}</b>
        </div>
      </div>
    );
  }
  return (
    <>
      <header>
        <div className="wrap line">
          <button className="logo" onClick={() => nav(0)}>
            <MountainSnow />
            Roamly
          </button>
          <nav>
            {["Explore", "Wishlist", "My trips"].map((s, i) => (
              <button
                key={s}
                onClick={() => nav(i)}
                className={(page === 3 ? 0 : page) === i ? "active" : ""}
              >
                {[<Compass />, <Heart />, <BriefcaseBusiness />][i]}
                {s}
                {i === 1 && saved.length ? " (" + saved.length + ")" : ""}
              </button>
            ))}
          </nav>
          <b className="currency">
            <Globe2 />
            PKR <span>AQ</span>
          </b>
        </div>
      </header>
      <main className="wrap">
        {(page === 0 || page === 3) && (
          <>
            {!page && (
              <div
                className="hero"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg,#061e30b8,transparent 84%),linear-gradient(0deg,#051f3155,transparent 60%),url(" +
                    img(photos[hero]) +
                    ")",
                }}
              >
                <div className="caption">
                  <span>
                    <MapPin />
                    {places[hero]}, {countries[hero]}
                  </span>
                  <h1>
                    Find your next
                    <br />
                    escape.
                  </h1>
                  <p>Handpicked stays in places worth exploring.</p>
                </div>
                <div className="arrows">
                  <button
                    aria-label="Previous photo"
                    onClick={() => H((slide + 2) % 3)}
                  >
                    <ArrowLeft />
                  </button>
                  <button
                    aria-label="Next photo"
                    onClick={() => H((slide + 1) % 3)}
                  >
                    <ArrowRight />
                  </button>
                </div>
              </div>
            )}
            <form
              className={"search " + (page ? "flat" : "")}
              onSubmit={(e) => {
                e.preventDefault();
                find();
              }}
            >
              <label>
                <MapPin />
                <div>
                  Destination
                  <select
                    value={form.city}
                    onChange={(e) => F({ ...form, city: e.target.value })}
                  >
                    <option value="">Where to?</option>
                    {places.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </label>
              {(["start", "end"] as const).map((k, i) => (
                <label key={k}>
                  <CalendarDays />
                  <div>
                    {i ? "Check-out" : "Check-in"}
                    <input
                      required
                      type="date"
                      min={i ? form.start : date()}
                      value={form[k]}
                      onChange={(e) => F({ ...form, [k]: e.target.value })}
                    />
                  </div>
                </label>
              ))}
              <label>
                <Users />
                <div>
                  Guests
                  <select
                    value={form.guests}
                    onChange={(e) => F({ ...form, guests: +e.target.value })}
                  >
                    {Array.from({ length: 8 }, (_, i) => (
                      <option key={i} value={i + 1}>
                        {i + 1} guest{i ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>
              </label>
              <button className="primary">
                <Search />
                Search
              </button>
            </form>
            {err && <p role="alert">{err}</p>}
          </>
        )}
        {!page && (
          <section>
            <div className="line">
              <h2>Popular destinations</h2>
              <div className="arrows">
                {[-1, 1].map((d) => (
                  <button
                    key={d}
                    aria-label={
                      d < 0 ? "Previous destinations" : "Next destinations"
                    }
                    onClick={() =>
                      strip.current?.scrollBy({
                        left: d * strip.current.clientWidth * 0.8,
                        behavior: "smooth",
                      })
                    }
                  >
                    {d < 0 ? <ArrowLeft /> : <ArrowRight />}
                  </button>
                ))}
              </div>
            </div>
            <div className="strip" ref={strip}>
              {places.map((p, i) => (
                <button className="place" key={p} onClick={() => find(p)}>
                  <img src={img(photos[i])} alt="" />
                  <div>
                    <b>{p}</b>
                    {countries[i]}
                  </div>
                  <ArrowUpRight />
                </button>
              ))}
            </div>
          </section>
        )}
        <section ref={list}>
          <div className="line">
            <h2>
              {
                [
                  "Featured stays",
                  "Your wishlist",
                  "My trips",
                  q.city || "All stays",
                ][page]
              }
            </h2>
            {page !== 2 && (
              <select
                aria-label="Sort hotels"
                value={sort}
                onChange={(e) => O(e.target.value)}
              >
                {["Recommended", "Lowest price", "Top rated"].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            )}
          </div>
          {page === 2 ? (
            <>
              {!trips.length && <p>No trips booked yet.</p>}
              {trips.map((t) => (
                <article key={t.ref}>
                  {ticket(t)}
                  <div className="line">
                    <button
                      onClick={() => {
                        R(t.ref);
                        M("Trip details");
                      }}
                    >
                      View receipt
                    </button>
                    {!t.cancelled && (
                      <button
                        onClick={() => {
                          if (confirm("Cancel this demo booking?"))
                            T(
                              trips.map((x) =>
                                x.ref === t.ref ? { ...x, cancelled: true } : x,
                              ),
                            );
                        }}
                      >
                        Cancel trip
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </>
          ) : (
            <>
              <div className="filters">
                <button
                  className={pool ? "chosen" : ""}
                  onClick={() => B(!pool)}
                >
                  Pool {pool ? "✓" : ""}
                </button>
                <label>
                  Max per night {money(budget)}{" "}
                  <input
                    type="range"
                    min="15000"
                    max="65000"
                    step="1000"
                    value={budget}
                    onChange={(e) => U(+e.target.value)}
                  />
                </label>
                <button onClick={reset}>Reset filters</button>
              </div>
              {!filtered.length && (
                <p>
                  No stays here yet. Try changing the filters or explore all
                  stays.
                </p>
              )}
              <div className="grid">
                {filtered.map((x) => (
                  <article key={x.id}>
                    <button className="photo" onClick={() => open(x.id)}>
                      <img alt={x.name} loading="lazy" src={img(x.pic)} />
                    </button>
                    <button
                      aria-label={"Save " + x.name}
                      aria-pressed={saved.includes(x.id)}
                      className="heart"
                      onClick={() => S(toggle(saved, x.id))}
                    >
                      <Heart fill={saved.includes(x.id) ? "#ec596c" : "none"} />
                    </button>
                    <div className="line">
                      <small>
                        {x.city}, {countries[x.id % 6]}
                      </small>
                      <b>
                        <Star />
                        {x.rating}
                      </b>
                    </div>
                    <button onClick={() => open(x.id)}>
                      <h3>{x.name}</h3>
                    </button>
                    <p>
                      Wi-Fi{x.pool ? " · Pool" : ""}
                      {x.breakfast ? " · Breakfast" : ""}
                    </p>
                    <div className="line">
                      <span>
                        <b>{money(x.rate)}</b> / night
                      </span>
                      <button
                        className="compare"
                        disabled={
                          compare.length === 3 && !compare.includes(x.id)
                        }
                        onClick={() => C(toggle(compare, x.id))}
                      >
                        {compare.includes(x.id) ? <Check /> : <Scale />}Compare
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
          {page !== 0 && (
            <button className="primary more" onClick={() => nav(0)}>
              Explore all stays
            </button>
          )}
        </section>
        <footer className="line">
          <b>Roamly</b>
          <span>
            Portfolio demo · Fictional hotels and prices · No real charges
          </span>
          <button onClick={() => window.scrollTo(0, 0)}>Back to top ↑</button>
        </footer>
      </main>
      {compare.length > 0 && (
        <div className="dock">
          <button
            disabled={compare.length < 2}
            onClick={() => M("Compare stays")}
          >
            Compare {compare.length} / 3 stays
          </button>
          <button aria-label="Clear comparison" onClick={() => C([])}>
            <X />
          </button>
        </div>
      )}
      <dialog ref={dialog} onCancel={() => M("")}>
        <div className="line">
          <h3>{modal}</h3>
          <button aria-label="Close" onClick={() => M("")}>
            <X />
          </button>
        </div>
        {modal === "Compare stays" ? (
          compare.map((i) => (
            <article key={i}>
              <h3>
                {hotels[i].name} · {hotels[i].rating} ★
              </h3>
              <p>
                {hotels[i].city} · {hotels[i].pool ? "Pool" : "No pool"} ·{" "}
                {hotels[i].breakfast ? "Breakfast included" : "Room only"}
              </p>
              <button className="primary" onClick={() => open(i)}>
                {money(quote(i, q, false).total)} total · View
              </button>
            </article>
          ))
        ) : modal === "Hotel details" ? (
          <>
            <img className="detail" src={img(h.pic)} alt={h.name} />
            <h2>{h.name}</h2>
            <p>
              {h.city} · {q.start} → {q.end} · {q.guests} guest(s)
            </p>
            <select
              aria-label="Room type"
              value={+suite}
              onChange={(e) => A(!!+e.target.value)}
            >
              <option value="0">Classic room · Sleeps 2</option>
              <option value="1">Family suite · Sleeps 4</option>
            </select>
            <p className="line">
              {bill.rooms} room(s) × {bill.nights} night(s)
              <b>{money(bill.base)}</b>
            </p>
            <p className="line">
              Taxes and fees (10%)<b>{money(bill.tax)}</b>
            </p>
            <h3 className="line">
              Total <span>{money(bill.total)}</span>
            </h3>
            <p>Simulation only. No payment or real reservation.</p>
            <button className="primary" onClick={confirmBooking}>
              Confirm demo booking <ArrowRight />
            </button>
          </>
        ) : (
          receipt && (
            <>
              {ticket(receipt)}
              <button className="primary" onClick={() => window.print()}>
                <Printer />
                Print / Save PDF
              </button>
            </>
          )
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
