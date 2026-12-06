/* LOCA - Veri katmanı (data access layer). localStorage + varsayılan veri. */
(function (w) {
  "use strict";
  var PREFIX = "loca_";

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function read(key) {
    try {
      var raw = localStorage.getItem(PREFIX + key);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* private mode / bozuk JSON: varsayılana düş */ }
    return clone(w.LOCA_DEFAULTS[key]);
  }

  function write(key, value) {
    try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); return true; }
    catch (e) { return false; }
  }

  function nextId(list) {
    return list.reduce(function (m, x) { return Math.max(m, x.id); }, 0) + 1;
  }

  /* Generic CRUD üretici: events, announcements, venues için ortak */
  function collection(key) {
    return {
      all:    function () { return read(key); },
      get:    function (id) { return read(key).find(function (x) { return x.id === Number(id); }) || null; },
      add:    function (item) {
        var list = read(key); item.id = nextId(list); list.push(item); write(key, list); return item;
      },
      update: function (id, patch) {
        var list = read(key);
        list = list.map(function (x) { return x.id === Number(id) ? Object.assign({}, x, patch) : x; });
        return write(key, list);
      },
      remove: function (id) {
        return write(key, read(key).filter(function (x) { return x.id !== Number(id); }));
      }
    };
  }

  var Store = {
    events: collection("events"),
    venues: collection("venues"),
    announcements: collection("announcements"),
    pages: { all: function () { return read("pages"); }, set: function (k, v) { var p = read("pages"); p[k] = v; return write("pages", p); } },
    categories: function () { return clone(w.LOCA_DEFAULTS.categories); },

    /* Yardımcılar */
    announcementsSorted: function (limit) {
      var l = read("announcements").sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
      return limit ? l.slice(0, limit) : l;
    },
    featuredEvents: function () { return read("events").filter(function (e) { return e.featured; }); },
    formatPrice: function (n) { return Number(n).toLocaleString("tr-TR") + " ₺"; },
    formatDate: function (iso) {
      return new Date(iso).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
    },
    reset: function () {
      Object.keys(w.LOCA_DEFAULTS).forEach(function (k) { localStorage.removeItem(PREFIX + k); });
    }
  };

  w.Store = Store;
})(window);