/*! For license information please see bundle.js.LICENSE.txt */
(() => {
  var e = {
      2314: (e, t, n) => {
        function r(e) {
          return (
            (r =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                    return typeof e;
                  }
                : function (e) {
                    return e &&
                      "function" == typeof Symbol &&
                      e.constructor === Symbol &&
                      e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
                  }),
            r(e)
          );
        }
        function o() {
          "use strict";
          o = function () {
            return t;
          };
          var e,
            t = {},
            n = Object.prototype,
            a = n.hasOwnProperty,
            i =
              Object.defineProperty ||
              function (e, t, n) {
                e[t] = n.value;
              },
            s = "function" == typeof Symbol ? Symbol : {},
            c = s.iterator || "@@iterator",
            u = s.asyncIterator || "@@asyncIterator",
            l = s.toStringTag || "@@toStringTag";
          function d(e, t, n) {
            return (
              Object.defineProperty(e, t, {
                value: n,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              }),
              e[t]
            );
          }
          try {
            d({}, "");
          } catch (e) {
            d = function (e, t, n) {
              return (e[t] = n);
            };
          }
          function f(e, t, n, r) {
            var o = t && t.prototype instanceof w ? t : w,
              a = Object.create(o.prototype),
              s = new L(r || []);
            return (i(a, "_invoke", { value: I(e, n, s) }), a);
          }
          function y(e, t, n) {
            try {
              return { type: "normal", arg: e.call(t, n) };
            } catch (e) {
              return { type: "throw", arg: e };
            }
          }
          t.wrap = f;
          var p = "suspendedStart",
            m = "suspendedYield",
            g = "executing",
            h = "completed",
            b = {};
          function w() {}
          function E() {}
          function _() {}
          var k = {};
          d(k, c, function () {
            return this;
          });
          var v = Object.getPrototypeOf,
            T = v && v(v(N([])));
          T && T !== n && a.call(T, c) && (k = T);
          var S = (_.prototype = w.prototype = Object.create(k));
          function O(e) {
            ["next", "throw", "return"].forEach(function (t) {
              d(e, t, function (e) {
                return this._invoke(t, e);
              });
            });
          }
          function A(e, t) {
            function n(o, i, s, c) {
              var u = y(e[o], e, i);
              if ("throw" !== u.type) {
                var l = u.arg,
                  d = l.value;
                return d && "object" == r(d) && a.call(d, "__await")
                  ? t.resolve(d.__await).then(
                      function (e) {
                        n("next", e, s, c);
                      },
                      function (e) {
                        n("throw", e, s, c);
                      },
                    )
                  : t.resolve(d).then(
                      function (e) {
                        ((l.value = e), s(l));
                      },
                      function (e) {
                        return n("throw", e, s, c);
                      },
                    );
              }
              c(u.arg);
            }
            var o;
            i(this, "_invoke", {
              value: function (e, r) {
                function a() {
                  return new t(function (t, o) {
                    n(e, r, t, o);
                  });
                }
                return (o = o ? o.then(a, a) : a());
              },
            });
          }
          function I(t, n, r) {
            var o = p;
            return function (a, i) {
              if (o === g) throw Error("Generator is already running");
              if (o === h) {
                if ("throw" === a) throw i;
                return { value: e, done: !0 };
              }
              for (r.method = a, r.arg = i; ; ) {
                var s = r.delegate;
                if (s) {
                  var c = D(s, r);
                  if (c) {
                    if (c === b) continue;
                    return c;
                  }
                }
                if ("next" === r.method) r.sent = r._sent = r.arg;
                else if ("throw" === r.method) {
                  if (o === p) throw ((o = h), r.arg);
                  r.dispatchException(r.arg);
                } else "return" === r.method && r.abrupt("return", r.arg);
                o = g;
                var u = y(t, n, r);
                if ("normal" === u.type) {
                  if (((o = r.done ? h : m), u.arg === b)) continue;
                  return { value: u.arg, done: r.done };
                }
                "throw" === u.type &&
                  ((o = h), (r.method = "throw"), (r.arg = u.arg));
              }
            };
          }
          function D(t, n) {
            var r = n.method,
              o = t.iterator[r];
            if (o === e)
              return (
                (n.delegate = null),
                ("throw" === r &&
                  t.iterator.return &&
                  ((n.method = "return"),
                  (n.arg = e),
                  D(t, n),
                  "throw" === n.method)) ||
                  ("return" !== r &&
                    ((n.method = "throw"),
                    (n.arg = new TypeError(
                      "The iterator does not provide a '" + r + "' method",
                    )))),
                b
              );
            var a = y(o, t.iterator, n.arg);
            if ("throw" === a.type)
              return (
                (n.method = "throw"),
                (n.arg = a.arg),
                (n.delegate = null),
                b
              );
            var i = a.arg;
            return i
              ? i.done
                ? ((n[t.resultName] = i.value),
                  (n.next = t.nextLoc),
                  "return" !== n.method && ((n.method = "next"), (n.arg = e)),
                  (n.delegate = null),
                  b)
                : i
              : ((n.method = "throw"),
                (n.arg = new TypeError("iterator result is not an object")),
                (n.delegate = null),
                b);
          }
          function C(e) {
            var t = { tryLoc: e[0] };
            (1 in e && (t.catchLoc = e[1]),
              2 in e && ((t.finallyLoc = e[2]), (t.afterLoc = e[3])),
              this.tryEntries.push(t));
          }
          function R(e) {
            var t = e.completion || {};
            ((t.type = "normal"), delete t.arg, (e.completion = t));
          }
          function L(e) {
            ((this.tryEntries = [{ tryLoc: "root" }]),
              e.forEach(C, this),
              this.reset(!0));
          }
          function N(t) {
            if (t || "" === t) {
              var n = t[c];
              if (n) return n.call(t);
              if ("function" == typeof t.next) return t;
              if (!isNaN(t.length)) {
                var o = -1,
                  i = function n() {
                    for (; ++o < t.length; )
                      if (a.call(t, o))
                        return ((n.value = t[o]), (n.done = !1), n);
                    return ((n.value = e), (n.done = !0), n);
                  };
                return (i.next = i);
              }
            }
            throw new TypeError(r(t) + " is not iterable");
          }
          return (
            (E.prototype = _),
            i(S, "constructor", { value: _, configurable: !0 }),
            i(_, "constructor", { value: E, configurable: !0 }),
            (E.displayName = d(_, l, "GeneratorFunction")),
            (t.isGeneratorFunction = function (e) {
              var t = "function" == typeof e && e.constructor;
              return (
                !!t &&
                (t === E || "GeneratorFunction" === (t.displayName || t.name))
              );
            }),
            (t.mark = function (e) {
              return (
                Object.setPrototypeOf
                  ? Object.setPrototypeOf(e, _)
                  : ((e.__proto__ = _), d(e, l, "GeneratorFunction")),
                (e.prototype = Object.create(S)),
                e
              );
            }),
            (t.awrap = function (e) {
              return { __await: e };
            }),
            O(A.prototype),
            d(A.prototype, u, function () {
              return this;
            }),
            (t.AsyncIterator = A),
            (t.async = function (e, n, r, o, a) {
              void 0 === a && (a = Promise);
              var i = new A(f(e, n, r, o), a);
              return t.isGeneratorFunction(n)
                ? i
                : i.next().then(function (e) {
                    return e.done ? e.value : i.next();
                  });
            }),
            O(S),
            d(S, l, "Generator"),
            d(S, c, function () {
              return this;
            }),
            d(S, "toString", function () {
              return "[object Generator]";
            }),
            (t.keys = function (e) {
              var t = Object(e),
                n = [];
              for (var r in t) n.push(r);
              return (
                n.reverse(),
                function e() {
                  for (; n.length; ) {
                    var r = n.pop();
                    if (r in t) return ((e.value = r), (e.done = !1), e);
                  }
                  return ((e.done = !0), e);
                }
              );
            }),
            (t.values = N),
            (L.prototype = {
              constructor: L,
              reset: function (t) {
                if (
                  ((this.prev = 0),
                  (this.next = 0),
                  (this.sent = this._sent = e),
                  (this.done = !1),
                  (this.delegate = null),
                  (this.method = "next"),
                  (this.arg = e),
                  this.tryEntries.forEach(R),
                  !t)
                )
                  for (var n in this)
                    "t" === n.charAt(0) &&
                      a.call(this, n) &&
                      !isNaN(+n.slice(1)) &&
                      (this[n] = e);
              },
              stop: function () {
                this.done = !0;
                var e = this.tryEntries[0].completion;
                if ("throw" === e.type) throw e.arg;
                return this.rval;
              },
              dispatchException: function (t) {
                if (this.done) throw t;
                var n = this;
                function r(r, o) {
                  return (
                    (s.type = "throw"),
                    (s.arg = t),
                    (n.next = r),
                    o && ((n.method = "next"), (n.arg = e)),
                    !!o
                  );
                }
                for (var o = this.tryEntries.length - 1; o >= 0; --o) {
                  var i = this.tryEntries[o],
                    s = i.completion;
                  if ("root" === i.tryLoc) return r("end");
                  if (i.tryLoc <= this.prev) {
                    var c = a.call(i, "catchLoc"),
                      u = a.call(i, "finallyLoc");
                    if (c && u) {
                      if (this.prev < i.catchLoc) return r(i.catchLoc, !0);
                      if (this.prev < i.finallyLoc) return r(i.finallyLoc);
                    } else if (c) {
                      if (this.prev < i.catchLoc) return r(i.catchLoc, !0);
                    } else {
                      if (!u)
                        throw Error("try statement without catch or finally");
                      if (this.prev < i.finallyLoc) return r(i.finallyLoc);
                    }
                  }
                }
              },
              abrupt: function (e, t) {
                for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                  var r = this.tryEntries[n];
                  if (
                    r.tryLoc <= this.prev &&
                    a.call(r, "finallyLoc") &&
                    this.prev < r.finallyLoc
                  ) {
                    var o = r;
                    break;
                  }
                }
                o &&
                  ("break" === e || "continue" === e) &&
                  o.tryLoc <= t &&
                  t <= o.finallyLoc &&
                  (o = null);
                var i = o ? o.completion : {};
                return (
                  (i.type = e),
                  (i.arg = t),
                  o
                    ? ((this.method = "next"), (this.next = o.finallyLoc), b)
                    : this.complete(i)
                );
              },
              complete: function (e, t) {
                if ("throw" === e.type) throw e.arg;
                return (
                  "break" === e.type || "continue" === e.type
                    ? (this.next = e.arg)
                    : "return" === e.type
                      ? ((this.rval = this.arg = e.arg),
                        (this.method = "return"),
                        (this.next = "end"))
                      : "normal" === e.type && t && (this.next = t),
                  b
                );
              },
              finish: function (e) {
                for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                  var n = this.tryEntries[t];
                  if (n.finallyLoc === e)
                    return (this.complete(n.completion, n.afterLoc), R(n), b);
                }
              },
              catch: function (e) {
                for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                  var n = this.tryEntries[t];
                  if (n.tryLoc === e) {
                    var r = n.completion;
                    if ("throw" === r.type) {
                      var o = r.arg;
                      R(n);
                    }
                    return o;
                  }
                }
                throw Error("illegal catch attempt");
              },
              delegateYield: function (t, n, r) {
                return (
                  (this.delegate = {
                    iterator: N(t),
                    resultName: n,
                    nextLoc: r,
                  }),
                  "next" === this.method && (this.arg = e),
                  b
                );
              },
            }),
            t
          );
        }
        function a(e, t, n, r, o, a, i) {
          try {
            var s = e[a](i),
              c = s.value;
          } catch (e) {
            return void n(e);
          }
          s.done ? t(c) : Promise.resolve(c).then(r, o);
        }
        function i(e) {
          return function () {
            var t = this,
              n = arguments;
            return new Promise(function (r, o) {
              var i = e.apply(t, n);
              function s(e) {
                a(i, r, o, s, c, "next", e);
              }
              function c(e) {
                a(i, r, o, s, c, "throw", e);
              }
              s(void 0);
            });
          };
        }
        var s = n(3474).getClient;
        (n(2072), n(9155));
        ((t.getAdvertising = (function () {
          var e = i(
            o().mark(function e(t, n) {
              return o().wrap(function (e) {
                for (;;)
                  switch ((e.prev = e.next)) {
                    case 0:
                      s()
                        .query(
                          "SELECT r.reklama_id AS \"id\", r.aktywna AS \"isActive\", r.czas_trwania AS \"duration\", json_build_object('centerId', p.podmiot_id, 'name', p.nazwa, 'shortcut', p.skrot) as center, json_build_object('fileId', pl.plik_id, 'fileName', pl.nazwa, 'originalFileName', pl.nazwa_oryginalna, 'fileType', pl.typ_pliku, 'url', pl.link) as file FROM reklamy r LEFT JOIN podmioty p USING(podmiot_id) LEFT JOIN pliki pl USING (plik_id) ORDER BY reklama_id",
                        )
                        .then(function (e) {
                          n.status(200).send(e.rows);
                        })
                        .catch(function (e) {
                          (n
                            .status(500)
                            .send({
                              message: "Cannot GET advertising from DB",
                              detailed_message: e,
                            }),
                            console.error(e));
                        });
                    case 2:
                    case "end":
                      return e.stop();
                  }
              }, e);
            }),
          );
          return function (t, n) {
            return e.apply(this, arguments);
          };
        })()),
          (t.getActiveAdvertising = (function () {
            var e = i(
              o().mark(function e(t, n) {
                return o().wrap(function (e) {
                  for (;;)
                    switch ((e.prev = e.next)) {
                      case 0:
                        s()
                          .query(
                            "SELECT r.reklama_id AS \"id\", r.aktywna AS \"isActive\", r.czas_trwania AS \"duration\", json_build_object('centerId', p.podmiot_id, 'name', p.nazwa, 'shortcut', p.skrot) as center, json_build_object('fileId', pl.plik_id, 'fileName', pl.nazwa, 'originalFileName', pl.nazwa_oryginalna, 'fileType', pl.typ_pliku, 'url', pl.link) as file FROM reklamy r LEFT JOIN podmioty p USING(podmiot_id) LEFT JOIN pliki pl USING (plik_id) WHERE r.aktywna = true ORDER BY reklama_id",
                          )
                          .then(function (e) {
                            n.status(200).send(e.rows);
                          })
                          .catch(function (e) {
                            (n
                              .status(500)
                              .send({
                                message: "Cannot GET advertising from DB",
                                detailed_message: e,
                              }),
                              console.error(e));
                          });
                      case 2:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            );
            return function (t, n) {
              return e.apply(this, arguments);
            };
          })()),
          (t.getAdvertisingByCenterShortcut = (function () {
            var e = i(
              o().mark(function e(t, n) {
                var r, a;
                return o().wrap(function (e) {
                  for (;;)
                    switch ((e.prev = e.next)) {
                      case 0:
                        ((r = s()),
                          (a = t.params.shortcut),
                          r
                            .query(
                              "SELECT r.reklama_id AS \"id\", r.nazwa_pliku AS \"fileName\", r.oryginalna_nazwa_pliku AS \"originalFileName\", r.typ_pliku AS \"fileType\", r.url, r.aktywna AS \"isActive\", json_build_object('centerId', p.podmiot_id, 'name', p.nazwa, 'shortcut', p.skrot) as center, json_build_object('fileId', pl.plik_id, 'fileName', pl.nazwa, 'fileType', pl.typ_pliku, 'url', pl.link) as file FROM reklamy r LEFT JOIN podmioty p USING(podmiot_id) LEFT JOIN pliki pl USING (plik_id) WHERE p.skrot = $1 ORDER BY reklama_id",
                              [a],
                            )
                            .then(function (e) {
                              n.status(200).send(e.rows);
                            })
                            .catch(function (e) {
                              (n
                                .status(500)
                                .send({
                                  message: "Cannot GET advertising from DB",
                                  detailed_message: e,
                                }),
                                console.error(e));
                            }));
                      case 3:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            );
            return function (t, n) {
              return e.apply(this, arguments);
            };
          })()),
          (t.createAdvertising = (function () {
            var e = i(
              o().mark(function e(t, n) {
                var r, a, i;
                return o().wrap(function (e) {
                  for (;;)
                    switch ((e.prev = e.next)) {
                      case 0:
                        ((r = s()),
                          (a = JSON.parse(t.body.advertising)),
                          (i = n.locals.fileId),
                          r
                            .query(
                              "INSERT INTO reklamy(aktywna, czas_trwania, podmiot_id, plik_id) VALUES ($1, $2, $3, $4)",
                              [true, a.duration, a.center.centerId, i],
                            )
                            .then(function (e) {
                              n.status(200).send(e.rows);
                            })
                            .catch(function (e) {
                              (n
                                .status(500)
                                .send({
                                  message: "Cannot INSERT advertising into DB",
                                  detailed_message: e,
                                }),
                                console.error(e));
                            }));
                      case 5:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            );
            return function (t, n) {
              return e.apply(this, arguments);
            };
          })()),
          (t.updateAdvertising = (function () {
            var e = i(
              o().mark(function e(t, n) {
                var r, a;
                return o().wrap(function (e) {
                  for (;;)
                    switch ((e.prev = e.next)) {
                      case 0:
                        ((r = s()),
                          (a = t.body),
                          r
                            .query(
                              "UPDATE reklamy SET podmiot_id = $1, czas_trwania = $2, aktywna = $3 WHERE reklama_id = $4",
                              [a.center.centerId, a.duration, a.isActive, a.id],
                            )
                            .then(function (e) {
                              n.status(200).send(e.rows);
                            })
                            .catch(function (e) {
                              (n
                                .status(500)
                                .send({
                                  message: "Cannot UPDATE advertising in DB",
                                  detailed_message: e,
                                }),
                                console.error(e));
                            }));
                      case 3:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            );
            return function (t, n) {
              return e.apply(this, arguments);
            };
          })()),
          (t.deleteAdvertising = (function () {
            var e = i(
              o().mark(function e(t, n, r) {
                var a, i;
                return o().wrap(function (e) {
                  for (;;)
                    switch ((e.prev = e.next)) {
                      case 0:
                        ((a = s()),
                          (i = t.params.id),
                          a
                            .query(
                              "DELETE FROM reklamy WHERE reklama_id = $1 RETURNING plik_id",
                              [i],
                            )
                            .then(function (e) {
                              ((n.locals.fileId = e.rows[0].plik_id), r());
                            })
                            .catch(function (e) {
                              (console.log(e),
                                n
                                  .status(500)
                                  .send({
                                    message:
                                      "Cannot DELETE advertising from DB",
                                    detailed_message: e,
                                  }));
                            }));
                      case 3:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            );
            return function (t, n, r) {
              return e.apply(this, arguments);
            };
          })()));
      },
      3856: (e, t, n) => {
        var r = n(3474).getClient;
        ((t.getTicketData = function (e, t) {
          r()
            .query(
              'SELECT b.data_wydruku as "printDate", b.data_wywolania as "callDate", gb.nazwa as "name", po.nazwa as "center", s.nazwa as "deskName" \n      FROM bilety b \n      LEFT JOIN grupy_biletowe gb ON b.grupa_biletowa_id=gb.grupa_biletowa_id \n      LEFT JOIN podmioty po ON b.podmiot_id=po.podmiot_id \n      LEFT JOIN stanowiska s ON b.stanowisko_id=s.stanowisko_id\n      ORDER BY b.data_wydruku ASC',
            )
            .then(function (e) {
              t.status(200).send(e.rows);
            })
            .catch(function (e) {
              (t
                .status(500)
                .send({
                  message: "Cannot GET data from DB",
                  detailed_message: e,
                }),
                console.error(e));
            });
        }),
          (t.getTicketDataForCurrentYear = function (e, t) {
            r()
              .query(
                'SELECT podmiot AS "center", EXTRACT(MONTH FROM data_wydruku) AS "month", EXTRACT(YEAR FROM data_wydruku) AS "year", count(*) AS "count" FROM statystyki WHERE data_wydruku >= now() - INTERVAL \'1 year\' GROUP BY podmiot, EXTRACT(MONTH FROM data_wydruku), EXTRACT(YEAR FROM data_wydruku)',
              )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET stats from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.getTicketClassData = function (e, t) {
            r()
              .query(
                'SELECT nazwa AS "name", count(*) AS "count" FROM bilety JOIN grupy_biletowe USING (grupa_biletowa_id) GROUP BY nazwa',
              )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET ticket class stats from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }));
      },
      3857: (e, t, n) => {
        function r(e) {
          return (
            (r =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                    return typeof e;
                  }
                : function (e) {
                    return e &&
                      "function" == typeof Symbol &&
                      e.constructor === Symbol &&
                      e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
                  }),
            r(e)
          );
        }
        function o(e, t) {
          var n = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var r = Object.getOwnPropertySymbols(e);
            (t &&
              (r = r.filter(function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable;
              })),
              n.push.apply(n, r));
          }
          return n;
        }
        function a(e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = null != arguments[t] ? arguments[t] : {};
            t % 2
              ? o(Object(n), !0).forEach(function (t) {
                  i(e, t, n[t]);
                })
              : Object.getOwnPropertyDescriptors
                ? Object.defineProperties(
                    e,
                    Object.getOwnPropertyDescriptors(n),
                  )
                : o(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                      e,
                      t,
                      Object.getOwnPropertyDescriptor(n, t),
                    );
                  });
          }
          return e;
        }
        function i(e, t, n) {
          return (
            (t = (function (e) {
              var t = (function (e, t) {
                if ("object" != r(e) || !e) return e;
                var n = e[Symbol.toPrimitive];
                if (void 0 !== n) {
                  var o = n.call(e, t || "default");
                  if ("object" != r(o)) return o;
                  throw new TypeError(
                    "@@toPrimitive must return a primitive value.",
                  );
                }
                return ("string" === t ? String : Number)(e);
              })(e, "string");
              return "symbol" == r(t) ? t : t + "";
            })(t)) in e
              ? Object.defineProperty(e, t, {
                  value: n,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
                })
              : (e[t] = n),
            e
          );
        }
        var s = n(3474).getClient;
        ((t.getAnnouncements = function (e, t) {
          s()
            .query(
              "SELECT r.komunikat_id AS \"announcementId\", r.wiadomosc AS \"message\", json_build_object('centerId', p.podmiot_id, 'name', p.nazwa, 'shortcut', p.skrot) as center FROM komunikaty r LEFT JOIN podmioty p USING(podmiot_id)",
            )
            .then(function (e) {
              t.status(200).send(e.rows);
            })
            .catch(function (e) {
              (t
                .status(500)
                .send({
                  message: "Cannot GET announcements from DB",
                  detailed_message: e,
                }),
                console.error(e));
            });
        }),
          (t.getAnnouncementById = function (e, t) {
            var n = s(),
              r = e.params.id;
            n.query(
              "SELECT komunikat_id AS \"announcementId\", wiadomosc as \"message\", json_build_object('centerId', p.podmiot_id, 'name', p.nazwa, 'shortcut', p.skrot) as center FROM komunikaty WHERE komunikat_id = $1",
              [r],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET announcement from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.getAnnouncementByCenterId = function (e, t) {
            var n = s(),
              r = e.params.id;
            isNaN(r)
              ? t.status(400).send({ message: "Id param cannot be null" })
              : n
                  .query(
                    "SELECT komunikat_id AS \"announcementId\", wiadomosc as \"message\", json_build_object('centerId', p.podmiot_id, 'name', p.nazwa, 'shortcut', p.skrot) as center FROM komunikaty LEFT JOIN podmioty p USING(podmiot_id) WHERE podmiot_id = $1",
                    [r],
                  )
                  .then(function (e) {
                    t.status(200).send(e.rows);
                  })
                  .catch(function (e) {
                    (t
                      .status(500)
                      .send({
                        message: "Cannot GET announcement by center from DB",
                        detailed_message: e,
                      }),
                      console.error(e));
                  });
          }),
          (t.createAnnouncement = function (e, t) {
            var n = s(),
              r = a({}, e.body);
            n.query("INSERT INTO komunikaty VALUES (DEFAULT, $1, $2)", [
              r.message,
              r.center.centerId,
            ])
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot INSERT announcement into DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.editAnnouncement = function (e, t) {
            var n = s(),
              r = a({}, e.body);
            n.query(
              "UPDATE komunikaty SET wiadomosc = $1, podmiot_id = $2 WHERE komunikat_id = $3",
              [r.message, r.center.centerId, r.announcementId],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot UPDATE announcement in DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.deleteAnnouncement = function (e, t) {
            var n = s(),
              r = a({}, e.body);
            n.query("DELETE FROM komunikaty WHERE komunikat_id = $1", [
              r.announcementId,
            ])
              .then(function () {
                t.status(200).send({
                  message: "Announcement deleted successfully",
                });
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot DELETE announcement from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }));
      },
      3370: (e, t, n) => {
        var r = n(3474).getClient;
        ((t.getArticles = function (e, t) {
          r()
            .query(
              "SELECT a.artykul_id as \"articleId\", a.tytul as \"title\", a.tresc as \"content\", json_build_object('fileId', p.plik_id, 'fileName', p.nazwa, 'url', p.link) as file FROM artykuly a NATURAL JOIN pliki p",
            )
            .then(function (e) {
              t.status(200).send(e.rows);
            })
            .catch(function (e) {
              (t
                .status(500)
                .send({
                  message: "Cannot GET articles from DB",
                  detailed_message: e,
                }),
                console.error(e));
            });
        }),
          (t.getArticleById = function (e, t) {
            var n = r(),
              o = e.params.articleId;
            n.query(
              "SELECT artykul_id AS \"articleId\", tytul as \"title\", tresc AS \"content\", json_build_object('fileId', p.plik_id, 'fileName', p.nazwa, 'url', p.link) as file FROM artykuly a NATURAL JOIN pliki p WHERE artykul_id = $1",
              [o],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET article from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.createArticle = function (e, t) {
            var n = r(),
              o = e.body.title,
              a = e.body.content,
              i = t.locals.fileId;
            n.query(
              "INSERT INTO artykuly(artykul_id, tytul, tresc, plik_id) VALUES (DEFAULT, $1, $2, $3)",
              [o, a, i],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot INSERT article into DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.editArticle = function (e, t) {
            var n = r(),
              o = e.body.articleId,
              a = e.body.title,
              i = e.body.content;
            n.query(
              "UPDATE artykuly SET tytul = $1, tresc = $2 WHERE artykul_id = $3",
              [a, i, o],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot UPDATE article in DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.deleteArticle = function (e, t) {
            var n = r(),
              o = e.body.articleId;
            n.query("DELETE FROM artykuly WHERE artykul_id = $1", [o])
              .then(function () {
                t.status(200).send({ message: "Article deleted successfully" });
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot DELETE article from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }));
      },
      6948: (e, t, n) => {
        var r = n(3474).getClient,
          o = n(8176).generateAccessToken;
        t.login = function (e, t) {
          var n = r(),
            a = e.body.username,
            i = e.body.password;
          n.query(
            "SELECT * FROM uzytkownicy WHERE nazwa_uzytkownika = $1 and haslo = $2",
            [a, i],
          )
            .then(function (e) {
              if (0 === e.rows.length)
                t.status(401).send({ message: "Invalid username or password" });
              else {
                var n = e.rows[0],
                  r = o({ userId: n.uzytkownik_id });
                t.status(200).send({ token: r, expiresIn: 2073600 });
              }
            })
            .catch(function (e) {
              (t.status(401).send({ message: "Something went wrong" }),
                console.error(e));
            });
        };
      },
      9903: (e, t, n) => {
        function r(e) {
          return (
            (r =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                    return typeof e;
                  }
                : function (e) {
                    return e &&
                      "function" == typeof Symbol &&
                      e.constructor === Symbol &&
                      e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
                  }),
            r(e)
          );
        }
        function o(e, t) {
          var n =
            ("undefined" != typeof Symbol && e[Symbol.iterator]) ||
            e["@@iterator"];
          if (!n) {
            if (
              Array.isArray(e) ||
              (n = (function (e, t) {
                if (e) {
                  if ("string" == typeof e) return a(e, t);
                  var n = {}.toString.call(e).slice(8, -1);
                  return (
                    "Object" === n && e.constructor && (n = e.constructor.name),
                    "Map" === n || "Set" === n
                      ? Array.from(e)
                      : "Arguments" === n ||
                          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                        ? a(e, t)
                        : void 0
                  );
                }
              })(e)) ||
              (t && e && "number" == typeof e.length)
            ) {
              n && (e = n);
              var r = 0,
                o = function () {};
              return {
                s: o,
                n: function () {
                  return r >= e.length
                    ? { done: !0 }
                    : { done: !1, value: e[r++] };
                },
                e: function (e) {
                  throw e;
                },
                f: o,
              };
            }
            throw new TypeError(
              "Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
            );
          }
          var i,
            s = !0,
            c = !1;
          return {
            s: function () {
              n = n.call(e);
            },
            n: function () {
              var e = n.next();
              return ((s = e.done), e);
            },
            e: function (e) {
              ((c = !0), (i = e));
            },
            f: function () {
              try {
                s || null == n.return || n.return();
              } finally {
                if (c) throw i;
              }
            },
          };
        }
        function a(e, t) {
          (null == t || t > e.length) && (t = e.length);
          for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
          return r;
        }
        function i(e, t) {
          var n = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var r = Object.getOwnPropertySymbols(e);
            (t &&
              (r = r.filter(function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable;
              })),
              n.push.apply(n, r));
          }
          return n;
        }
        function s(e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = null != arguments[t] ? arguments[t] : {};
            t % 2
              ? i(Object(n), !0).forEach(function (t) {
                  c(e, t, n[t]);
                })
              : Object.getOwnPropertyDescriptors
                ? Object.defineProperties(
                    e,
                    Object.getOwnPropertyDescriptors(n),
                  )
                : i(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                      e,
                      t,
                      Object.getOwnPropertyDescriptor(n, t),
                    );
                  });
          }
          return e;
        }
        function c(e, t, n) {
          return (
            (t = (function (e) {
              var t = (function (e, t) {
                if ("object" != r(e) || !e) return e;
                var n = e[Symbol.toPrimitive];
                if (void 0 !== n) {
                  var o = n.call(e, t || "default");
                  if ("object" != r(o)) return o;
                  throw new TypeError(
                    "@@toPrimitive must return a primitive value.",
                  );
                }
                return ("string" === t ? String : Number)(e);
              })(e, "string");
              return "symbol" == r(t) ? t : t + "";
            })(t)) in e
              ? Object.defineProperty(e, t, {
                  value: n,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
                })
              : (e[t] = n),
            e
          );
        }
        function u() {
          "use strict";
          u = function () {
            return t;
          };
          var e,
            t = {},
            n = Object.prototype,
            o = n.hasOwnProperty,
            a =
              Object.defineProperty ||
              function (e, t, n) {
                e[t] = n.value;
              },
            i = "function" == typeof Symbol ? Symbol : {},
            s = i.iterator || "@@iterator",
            c = i.asyncIterator || "@@asyncIterator",
            l = i.toStringTag || "@@toStringTag";
          function d(e, t, n) {
            return (
              Object.defineProperty(e, t, {
                value: n,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              }),
              e[t]
            );
          }
          try {
            d({}, "");
          } catch (e) {
            d = function (e, t, n) {
              return (e[t] = n);
            };
          }
          function f(e, t, n, r) {
            var o = t && t.prototype instanceof w ? t : w,
              i = Object.create(o.prototype),
              s = new L(r || []);
            return (a(i, "_invoke", { value: I(e, n, s) }), i);
          }
          function y(e, t, n) {
            try {
              return { type: "normal", arg: e.call(t, n) };
            } catch (e) {
              return { type: "throw", arg: e };
            }
          }
          t.wrap = f;
          var p = "suspendedStart",
            m = "suspendedYield",
            g = "executing",
            h = "completed",
            b = {};
          function w() {}
          function E() {}
          function _() {}
          var k = {};
          d(k, s, function () {
            return this;
          });
          var v = Object.getPrototypeOf,
            T = v && v(v(N([])));
          T && T !== n && o.call(T, s) && (k = T);
          var S = (_.prototype = w.prototype = Object.create(k));
          function O(e) {
            ["next", "throw", "return"].forEach(function (t) {
              d(e, t, function (e) {
                return this._invoke(t, e);
              });
            });
          }
          function A(e, t) {
            function n(a, i, s, c) {
              var u = y(e[a], e, i);
              if ("throw" !== u.type) {
                var l = u.arg,
                  d = l.value;
                return d && "object" == r(d) && o.call(d, "__await")
                  ? t.resolve(d.__await).then(
                      function (e) {
                        n("next", e, s, c);
                      },
                      function (e) {
                        n("throw", e, s, c);
                      },
                    )
                  : t.resolve(d).then(
                      function (e) {
                        ((l.value = e), s(l));
                      },
                      function (e) {
                        return n("throw", e, s, c);
                      },
                    );
              }
              c(u.arg);
            }
            var i;
            a(this, "_invoke", {
              value: function (e, r) {
                function o() {
                  return new t(function (t, o) {
                    n(e, r, t, o);
                  });
                }
                return (i = i ? i.then(o, o) : o());
              },
            });
          }
          function I(t, n, r) {
            var o = p;
            return function (a, i) {
              if (o === g) throw Error("Generator is already running");
              if (o === h) {
                if ("throw" === a) throw i;
                return { value: e, done: !0 };
              }
              for (r.method = a, r.arg = i; ; ) {
                var s = r.delegate;
                if (s) {
                  var c = D(s, r);
                  if (c) {
                    if (c === b) continue;
                    return c;
                  }
                }
                if ("next" === r.method) r.sent = r._sent = r.arg;
                else if ("throw" === r.method) {
                  if (o === p) throw ((o = h), r.arg);
                  r.dispatchException(r.arg);
                } else "return" === r.method && r.abrupt("return", r.arg);
                o = g;
                var u = y(t, n, r);
                if ("normal" === u.type) {
                  if (((o = r.done ? h : m), u.arg === b)) continue;
                  return { value: u.arg, done: r.done };
                }
                "throw" === u.type &&
                  ((o = h), (r.method = "throw"), (r.arg = u.arg));
              }
            };
          }
          function D(t, n) {
            var r = n.method,
              o = t.iterator[r];
            if (o === e)
              return (
                (n.delegate = null),
                ("throw" === r &&
                  t.iterator.return &&
                  ((n.method = "return"),
                  (n.arg = e),
                  D(t, n),
                  "throw" === n.method)) ||
                  ("return" !== r &&
                    ((n.method = "throw"),
                    (n.arg = new TypeError(
                      "The iterator does not provide a '" + r + "' method",
                    )))),
                b
              );
            var a = y(o, t.iterator, n.arg);
            if ("throw" === a.type)
              return (
                (n.method = "throw"),
                (n.arg = a.arg),
                (n.delegate = null),
                b
              );
            var i = a.arg;
            return i
              ? i.done
                ? ((n[t.resultName] = i.value),
                  (n.next = t.nextLoc),
                  "return" !== n.method && ((n.method = "next"), (n.arg = e)),
                  (n.delegate = null),
                  b)
                : i
              : ((n.method = "throw"),
                (n.arg = new TypeError("iterator result is not an object")),
                (n.delegate = null),
                b);
          }
          function C(e) {
            var t = { tryLoc: e[0] };
            (1 in e && (t.catchLoc = e[1]),
              2 in e && ((t.finallyLoc = e[2]), (t.afterLoc = e[3])),
              this.tryEntries.push(t));
          }
          function R(e) {
            var t = e.completion || {};
            ((t.type = "normal"), delete t.arg, (e.completion = t));
          }
          function L(e) {
            ((this.tryEntries = [{ tryLoc: "root" }]),
              e.forEach(C, this),
              this.reset(!0));
          }
          function N(t) {
            if (t || "" === t) {
              var n = t[s];
              if (n) return n.call(t);
              if ("function" == typeof t.next) return t;
              if (!isNaN(t.length)) {
                var a = -1,
                  i = function n() {
                    for (; ++a < t.length; )
                      if (o.call(t, a))
                        return ((n.value = t[a]), (n.done = !1), n);
                    return ((n.value = e), (n.done = !0), n);
                  };
                return (i.next = i);
              }
            }
            throw new TypeError(r(t) + " is not iterable");
          }
          return (
            (E.prototype = _),
            a(S, "constructor", { value: _, configurable: !0 }),
            a(_, "constructor", { value: E, configurable: !0 }),
            (E.displayName = d(_, l, "GeneratorFunction")),
            (t.isGeneratorFunction = function (e) {
              var t = "function" == typeof e && e.constructor;
              return (
                !!t &&
                (t === E || "GeneratorFunction" === (t.displayName || t.name))
              );
            }),
            (t.mark = function (e) {
              return (
                Object.setPrototypeOf
                  ? Object.setPrototypeOf(e, _)
                  : ((e.__proto__ = _), d(e, l, "GeneratorFunction")),
                (e.prototype = Object.create(S)),
                e
              );
            }),
            (t.awrap = function (e) {
              return { __await: e };
            }),
            O(A.prototype),
            d(A.prototype, c, function () {
              return this;
            }),
            (t.AsyncIterator = A),
            (t.async = function (e, n, r, o, a) {
              void 0 === a && (a = Promise);
              var i = new A(f(e, n, r, o), a);
              return t.isGeneratorFunction(n)
                ? i
                : i.next().then(function (e) {
                    return e.done ? e.value : i.next();
                  });
            }),
            O(S),
            d(S, l, "Generator"),
            d(S, s, function () {
              return this;
            }),
            d(S, "toString", function () {
              return "[object Generator]";
            }),
            (t.keys = function (e) {
              var t = Object(e),
                n = [];
              for (var r in t) n.push(r);
              return (
                n.reverse(),
                function e() {
                  for (; n.length; ) {
                    var r = n.pop();
                    if (r in t) return ((e.value = r), (e.done = !1), e);
                  }
                  return ((e.done = !0), e);
                }
              );
            }),
            (t.values = N),
            (L.prototype = {
              constructor: L,
              reset: function (t) {
                if (
                  ((this.prev = 0),
                  (this.next = 0),
                  (this.sent = this._sent = e),
                  (this.done = !1),
                  (this.delegate = null),
                  (this.method = "next"),
                  (this.arg = e),
                  this.tryEntries.forEach(R),
                  !t)
                )
                  for (var n in this)
                    "t" === n.charAt(0) &&
                      o.call(this, n) &&
                      !isNaN(+n.slice(1)) &&
                      (this[n] = e);
              },
              stop: function () {
                this.done = !0;
                var e = this.tryEntries[0].completion;
                if ("throw" === e.type) throw e.arg;
                return this.rval;
              },
              dispatchException: function (t) {
                if (this.done) throw t;
                var n = this;
                function r(r, o) {
                  return (
                    (s.type = "throw"),
                    (s.arg = t),
                    (n.next = r),
                    o && ((n.method = "next"), (n.arg = e)),
                    !!o
                  );
                }
                for (var a = this.tryEntries.length - 1; a >= 0; --a) {
                  var i = this.tryEntries[a],
                    s = i.completion;
                  if ("root" === i.tryLoc) return r("end");
                  if (i.tryLoc <= this.prev) {
                    var c = o.call(i, "catchLoc"),
                      u = o.call(i, "finallyLoc");
                    if (c && u) {
                      if (this.prev < i.catchLoc) return r(i.catchLoc, !0);
                      if (this.prev < i.finallyLoc) return r(i.finallyLoc);
                    } else if (c) {
                      if (this.prev < i.catchLoc) return r(i.catchLoc, !0);
                    } else {
                      if (!u)
                        throw Error("try statement without catch or finally");
                      if (this.prev < i.finallyLoc) return r(i.finallyLoc);
                    }
                  }
                }
              },
              abrupt: function (e, t) {
                for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                  var r = this.tryEntries[n];
                  if (
                    r.tryLoc <= this.prev &&
                    o.call(r, "finallyLoc") &&
                    this.prev < r.finallyLoc
                  ) {
                    var a = r;
                    break;
                  }
                }
                a &&
                  ("break" === e || "continue" === e) &&
                  a.tryLoc <= t &&
                  t <= a.finallyLoc &&
                  (a = null);
                var i = a ? a.completion : {};
                return (
                  (i.type = e),
                  (i.arg = t),
                  a
                    ? ((this.method = "next"), (this.next = a.finallyLoc), b)
                    : this.complete(i)
                );
              },
              complete: function (e, t) {
                if ("throw" === e.type) throw e.arg;
                return (
                  "break" === e.type || "continue" === e.type
                    ? (this.next = e.arg)
                    : "return" === e.type
                      ? ((this.rval = this.arg = e.arg),
                        (this.method = "return"),
                        (this.next = "end"))
                      : "normal" === e.type && t && (this.next = t),
                  b
                );
              },
              finish: function (e) {
                for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                  var n = this.tryEntries[t];
                  if (n.finallyLoc === e)
                    return (this.complete(n.completion, n.afterLoc), R(n), b);
                }
              },
              catch: function (e) {
                for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                  var n = this.tryEntries[t];
                  if (n.tryLoc === e) {
                    var r = n.completion;
                    if ("throw" === r.type) {
                      var o = r.arg;
                      R(n);
                    }
                    return o;
                  }
                }
                throw Error("illegal catch attempt");
              },
              delegateYield: function (t, n, r) {
                return (
                  (this.delegate = {
                    iterator: N(t),
                    resultName: n,
                    nextLoc: r,
                  }),
                  "next" === this.method && (this.arg = e),
                  b
                );
              },
            }),
            t
          );
        }
        function l(e, t, n, r, o, a, i) {
          try {
            var s = e[a](i),
              c = s.value;
          } catch (e) {
            return void n(e);
          }
          s.done ? t(c) : Promise.resolve(c).then(r, o);
        }
        function d(e) {
          return function () {
            var t = this,
              n = arguments;
            return new Promise(function (r, o) {
              var a = e.apply(t, n);
              function i(e) {
                l(a, r, o, i, s, "next", e);
              }
              function s(e) {
                l(a, r, o, i, s, "throw", e);
              }
              i(void 0);
            });
          };
        }
        var f = n(3474).getClient;
        ((t.getAutomats = (function () {
          var e = d(
            u().mark(function e(t, n) {
              var r;
              return u().wrap(function (e) {
                for (;;)
                  switch ((e.prev = e.next)) {
                    case 0:
                      return ((e.next = 2), f());
                    case 2:
                      (r = e.sent)
                        .query(
                          "SELECT a.automat_id AS \"automatId\", a.naglowek as \"header\", \n            json_build_object('centerId', p.podmiot_id, 'name', p.nazwa, 'shortcut', p.skrot) as center, \n            a.audio, a.nfz, a.skaner as \"scanner\"\n            FROM automaty a \n            LEFT JOIN podmioty p USING(podmiot_id)\n            ORDER BY a.automat_id",
                        )
                        .then(
                          (function () {
                            var e = d(
                              u().mark(function e(t) {
                                var o;
                                return u().wrap(function (e) {
                                  for (;;)
                                    switch ((e.prev = e.next)) {
                                      case 0:
                                        return (
                                          (e.next = 2),
                                          Promise.all(
                                            t.rows.map(
                                              (function () {
                                                var e = d(
                                                  u().mark(function e(t) {
                                                    var n, o;
                                                    return u().wrap(function (
                                                      e,
                                                    ) {
                                                      for (;;)
                                                        switch (
                                                          (e.prev = e.next)
                                                        ) {
                                                          case 0:
                                                            return (
                                                              (e.next = 2),
                                                              r.query(
                                                                'SELECT DISTINCT g.grupa_biletowa_id AS "ticketClassId", g.nazwa AS name, g.oznaczenie AS mark, g.kolor AS color, g.limit_biletow AS "limit"\n             FROM grupy_biletowe g\n             INNER JOIN automaty_grupy_biletowe ag ON g.grupa_biletowa_id = ag.grupa_biletowa_id\n             WHERE ag.automat_id = $1',
                                                                [t.automatId],
                                                              )
                                                            );
                                                          case 2:
                                                            return (
                                                              (n = e.sent),
                                                              (e.next = 5),
                                                              r.query(
                                                                'SELECT DISTINCT kb.kategoria_biletowa_id AS "ticketCategoryId", kb.nazwa AS name\n             FROM kategorie_biletowe kb\n             INNER JOIN automaty_kategorie_biletowe akb ON kb.kategoria_biletowa_id = akb.kategoria_biletowa_id\n             WHERE akb.automat_id = $1',
                                                                [t.automatId],
                                                              )
                                                            );
                                                          case 5:
                                                            return (
                                                              (o = e.sent),
                                                              e.abrupt(
                                                                "return",
                                                                {
                                                                  automatId:
                                                                    t.automatId,
                                                                  header:
                                                                    t.header,
                                                                  center:
                                                                    t.center,
                                                                  ticketClasses:
                                                                    n.rows,
                                                                  ticketCategories:
                                                                    o.rows,
                                                                  audio:
                                                                    t.audio,
                                                                  nfz: t.nfz,
                                                                  scanner:
                                                                    t.scanner,
                                                                },
                                                              )
                                                            );
                                                          case 7:
                                                          case "end":
                                                            return e.stop();
                                                        }
                                                    }, e);
                                                  }),
                                                );
                                                return function (t) {
                                                  return e.apply(
                                                    this,
                                                    arguments,
                                                  );
                                                };
                                              })(),
                                            ),
                                          )
                                        );
                                      case 2:
                                        ((o = e.sent), n.status(200).send(o));
                                      case 4:
                                      case "end":
                                        return e.stop();
                                    }
                                }, e);
                              }),
                            );
                            return function (t) {
                              return e.apply(this, arguments);
                            };
                          })(),
                        )
                        .catch(function (e) {
                          (n
                            .status(500)
                            .send({
                              message: "Cannot GET automats from DB",
                              detailed_message: e,
                            }),
                            console.error(e));
                        });
                    case 4:
                    case "end":
                      return e.stop();
                  }
              }, e);
            }),
          );
          return function (t, n) {
            return e.apply(this, arguments);
          };
        })()),
          (t.getAutomatById = (function () {
            var e = d(
              u().mark(function e(t, n) {
                var r, o;
                return u().wrap(function (e) {
                  for (;;)
                    switch ((e.prev = e.next)) {
                      case 0:
                        return ((e.next = 2), f());
                      case 2:
                        ((r = e.sent),
                          (o = t.params.automatId),
                          r
                            .query(
                              "SELECT a.automat_id AS \"automatId\", \n       a.naglowek as \"header\", \n       json_build_object('centerId', p.podmiot_id, 'name', p.nazwa, 'shortcut', p.skrot) as center, \n       a.audio, \n       a.nfz, a.skaner as \"scanner\"\nFROM automaty a \nLEFT JOIN podmioty p USING(podmiot_id)\nWHERE a.automat_id = $1",
                              [o],
                            )
                            .then(
                              (function () {
                                var e = d(
                                  u().mark(function e(t) {
                                    var a, i, s, c;
                                    return u().wrap(function (e) {
                                      for (;;)
                                        switch ((e.prev = e.next)) {
                                          case 0:
                                            if (0 !== t.rows.length) {
                                              e.next = 3;
                                              break;
                                            }
                                            return (
                                              n
                                                .status(404)
                                                .send({
                                                  message: "Automat not found",
                                                }),
                                              e.abrupt("return")
                                            );
                                          case 3:
                                            return (
                                              (a = t.rows[0]),
                                              (e.next = 6),
                                              r.query(
                                                'SELECT g.grupa_biletowa_id AS "ticketClassId", g.nazwa AS name, g.oznaczenie AS mark, g.kolor AS color, g.limit_biletow AS "limit",\n         COALESCE(b.ticket_count, 0) AS "printedAmount",\n         COALESCE(q.queue_count, 0) AS "inQueue"\n         FROM grupy_biletowe g\n         INNER JOIN automaty_grupy_biletowe ag ON g.grupa_biletowa_id = ag.grupa_biletowa_id\n         LEFT JOIN (\n           SELECT grupa_biletowa_id, COUNT(*) as ticket_count\n           FROM bilety\n           WHERE DATE(data_wydruku) = CURRENT_DATE\n           GROUP BY grupa_biletowa_id\n         ) b ON g.grupa_biletowa_id = b.grupa_biletowa_id\n         LEFT JOIN (\n           SELECT oznaczenie, COUNT(*) as queue_count\n           FROM bilety_wydrukowane\n           WHERE nieobecny = false AND data_wywolania IS NULL\n           GROUP BY oznaczenie\n         ) q ON g.oznaczenie = q.oznaczenie\n         WHERE ag.automat_id = $1',
                                                [o],
                                              )
                                            );
                                          case 6:
                                            return (
                                              (i = e.sent),
                                              (e.next = 9),
                                              r.query(
                                                'SELECT kb.kategoria_biletowa_id AS "ticketCategoryId", kb.nazwa AS name\n         FROM kategorie_biletowe kb\n         INNER JOIN automaty_kategorie_biletowe akb ON kb.kategoria_biletowa_id = akb.kategoria_biletowa_id\n         WHERE akb.automat_id = $1',
                                                [o],
                                              )
                                            );
                                          case 9:
                                            return (
                                              (s = e.sent),
                                              (e.next = 12),
                                              Promise.all(
                                                s.rows.map(
                                                  (function () {
                                                    var e = d(
                                                      u().mark(function e(t) {
                                                        var n;
                                                        return u().wrap(
                                                          function (e) {
                                                            for (;;)
                                                              switch (
                                                                (e.prev =
                                                                  e.next)
                                                              ) {
                                                                case 0:
                                                                  return (
                                                                    (e.next = 2),
                                                                    r.query(
                                                                      'SELECT g.grupa_biletowa_id AS "ticketClassId", g.nazwa AS name, g.oznaczenie AS mark, g.kolor AS color, g.limit_biletow AS "limit",\n             COALESCE(b.ticket_count, 0) AS "printedAmount",\n             COALESCE(q.queue_count, 0) AS "inQueue"\n             FROM grupy_biletowe g\n             INNER JOIN kategorie_grupy_biletowe kb_gb ON g.grupa_biletowa_id = kb_gb.grupa_biletowa_id\n             LEFT JOIN (\n               SELECT grupa_biletowa_id, COUNT(*) as ticket_count\n               FROM bilety\n               WHERE DATE(data_wydruku) = CURRENT_DATE\n               GROUP BY grupa_biletowa_id\n             ) b ON g.grupa_biletowa_id = b.grupa_biletowa_id\n             LEFT JOIN (\n               SELECT oznaczenie, COUNT(*) as queue_count\n               FROM bilety_wydrukowane\n               WHERE nieobecny = false AND data_wywolania IS NULL\n               GROUP BY oznaczenie\n             ) q ON g.oznaczenie = q.oznaczenie\n             WHERE kb_gb.kategoria_biletowa_id = $1',
                                                                      [
                                                                        t.ticketCategoryId,
                                                                      ],
                                                                    )
                                                                  );
                                                                case 2:
                                                                  return (
                                                                    (n =
                                                                      e.sent),
                                                                    e.abrupt(
                                                                      "return",
                                                                      {
                                                                        ticketCategoryId:
                                                                          t.ticketCategoryId,
                                                                        name: t.name,
                                                                        ticketClasses:
                                                                          n.rows,
                                                                      },
                                                                    )
                                                                  );
                                                                case 4:
                                                                case "end":
                                                                  return e.stop();
                                                              }
                                                          },
                                                          e,
                                                        );
                                                      }),
                                                    );
                                                    return function (t) {
                                                      return e.apply(
                                                        this,
                                                        arguments,
                                                      );
                                                    };
                                                  })(),
                                                ),
                                              )
                                            );
                                          case 12:
                                            ((c = e.sent),
                                              n
                                                .status(200)
                                                .send([
                                                  {
                                                    automatId: a.automatId,
                                                    header: a.header,
                                                    center: a.center,
                                                    ticketClasses: i.rows,
                                                    ticketCategories: c,
                                                    audio: a.audio,
                                                    nfz: a.nfz,
                                                    scanner: a.scanner,
                                                  },
                                                ]));
                                          case 14:
                                          case "end":
                                            return e.stop();
                                        }
                                    }, e);
                                  }),
                                );
                                return function (t) {
                                  return e.apply(this, arguments);
                                };
                              })(),
                            )
                            .catch(function (e) {
                              (n
                                .status(500)
                                .send({
                                  message: "Cannot GET automat from DB",
                                  detailed_message: e,
                                }),
                                console.error(e));
                            }));
                      case 5:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            );
            return function (t, n) {
              return e.apply(this, arguments);
            };
          })()),
          (t.createAutomat = (function () {
            var e = d(
              u().mark(function e(t, n) {
                var r, a;
                return u().wrap(function (e) {
                  for (;;)
                    switch ((e.prev = e.next)) {
                      case 0:
                        return ((e.next = 2), f());
                      case 2:
                        ((r = e.sent),
                          (a = s({}, t.body)),
                          r
                            .query(
                              'INSERT INTO automaty (naglowek, podmiot_id, audio, nfz, skaner) VALUES ($1, $2, $3, $4, $5) RETURNING automat_id AS "automatId"',
                              [
                                a.header,
                                a.center.centerId,
                                a.audio,
                                a.nfz,
                                a.scanner,
                              ],
                            )
                            .then(function (e) {
                              if (
                                a.ticketClasses &&
                                a.ticketClasses.length > 0
                              ) {
                                var t,
                                  i = o(a.ticketClasses);
                                try {
                                  for (i.s(); !(t = i.n()).done; ) {
                                    var s = t.value;
                                    r.query(
                                      "INSERT INTO automaty_grupy_biletowe (automat_id, grupa_biletowa_id) VALUES ($1, $2)",
                                      [e.rows[0].automatId, s.ticketClassId],
                                    ).catch(function (e) {
                                      (n
                                        .status(500)
                                        .send({
                                          message:
                                            "Cannot Append Ticket Class into DB",
                                          detailed_message: e,
                                        }),
                                        console.error(e));
                                    });
                                  }
                                } catch (e) {
                                  i.e(e);
                                } finally {
                                  i.f();
                                }
                              }
                              if (
                                a.ticketCategories &&
                                a.ticketCategories.length > 0
                              ) {
                                var c,
                                  u = o(a.ticketCategories);
                                try {
                                  for (u.s(); !(c = u.n()).done; ) {
                                    var l = c.value;
                                    r.query(
                                      "INSERT INTO automaty_kategorie_biletowe (automat_id, kategoria_biletowa_id) VALUES ($1, $2)",
                                      [e.rows[0].automatId, l.ticketCategoryId],
                                    ).catch(function (e) {
                                      (n
                                        .status(500)
                                        .send({
                                          message:
                                            "Cannot Append Ticket Category into DB",
                                          detailed_message: e,
                                        }),
                                        console.error(e));
                                    });
                                  }
                                } catch (e) {
                                  u.e(e);
                                } finally {
                                  u.f();
                                }
                              }
                              n.status(200).send(e.rows);
                            })
                            .catch(function (e) {
                              (n
                                .status(500)
                                .send({
                                  message: "Cannot create automat in DB",
                                  detailed_message: e,
                                }),
                                console.error(e));
                            }));
                      case 5:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            );
            return function (t, n) {
              return e.apply(this, arguments);
            };
          })()),
          (t.editAutomat = (function () {
            var e = d(
              u().mark(function e(t, n) {
                var r, a, i, c, l, d, y, p;
                return u().wrap(function (e) {
                  for (;;)
                    switch ((e.prev = e.next)) {
                      case 0:
                        return ((e.next = 2), f());
                      case 2:
                        if (
                          ((r = e.sent),
                          (a = s({}, t.body)),
                          r.query(
                            "DELETE FROM automaty_grupy_biletowe WHERE automat_id = $1",
                            [a.automatId],
                          ),
                          r.query(
                            "DELETE FROM automaty_kategorie_biletowe WHERE automat_id = $1",
                            [a.automatId],
                          ),
                          a.ticketClasses && a.ticketClasses.length > 0)
                        ) {
                          i = o(a.ticketClasses);
                          try {
                            for (i.s(); !(c = i.n()).done; )
                              ((l = c.value),
                                r.query(
                                  "INSERT INTO automaty_grupy_biletowe (automat_id, grupa_biletowa_id) VALUES ($1, $2)",
                                  [a.automatId, l.ticketClassId],
                                ));
                          } catch (e) {
                            i.e(e);
                          } finally {
                            i.f();
                          }
                        }
                        if (
                          a.ticketCategories &&
                          a.ticketCategories.length > 0
                        ) {
                          d = o(a.ticketCategories);
                          try {
                            for (d.s(); !(y = d.n()).done; )
                              ((p = y.value),
                                r.query(
                                  "INSERT INTO automaty_kategorie_biletowe (automat_id, kategoria_biletowa_id) VALUES ($1, $2)",
                                  [a.automatId, p.ticketCategoryId],
                                ));
                          } catch (e) {
                            d.e(e);
                          } finally {
                            d.f();
                          }
                        }
                        r.query(
                          "UPDATE automaty SET naglowek = $1, podmiot_id = $2, audio = $3, nfz = $4, skaner = $5 WHERE automat_id = $6",
                          [
                            a.header,
                            a.center.centerId,
                            a.audio,
                            a.nfz,
                            a.scanner,
                            a.automatId,
                          ],
                        )
                          .then(function (e) {
                            n.status(200).send(e.rows);
                          })
                          .catch(function (e) {
                            (n
                              .status(500)
                              .send({
                                message: "Cannot UPDATE automat in DB",
                                detailed_message: e,
                              }),
                              console.error(e));
                          });
                      case 9:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            );
            return function (t, n) {
              return e.apply(this, arguments);
            };
          })()),
          (t.deleteAutomat = (function () {
            var e = d(
              u().mark(function e(t, n) {
                var r, o;
                return u().wrap(function (e) {
                  for (;;)
                    switch ((e.prev = e.next)) {
                      case 0:
                        return ((e.next = 2), f());
                      case 2:
                        ((r = e.sent),
                          (o = t.params.automatId),
                          r.query(
                            "DELETE FROM automaty_grupy_biletowe WHERE automat_id = $1",
                            [o],
                          ),
                          r.query(
                            "DELETE FROM automaty_kategorie_biletowe WHERE automat_id = $1",
                            [o],
                          ),
                          r
                            .query(
                              "DELETE FROM automaty WHERE automat_id = $1",
                              [o],
                            )
                            .then(function () {
                              n.status(200).send({
                                message: "Automat deleted successfully",
                              });
                            })
                            .catch(function (e) {
                              (n
                                .status(500)
                                .send({
                                  message: "Cannot DELETE automat from DB",
                                  detailed_message: e,
                                }),
                                console.error(e));
                            }));
                      case 7:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            );
            return function (t, n) {
              return e.apply(this, arguments);
            };
          })()));
      },
      4039: (e, t, n) => {
        function r(e) {
          return (
            (r =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                    return typeof e;
                  }
                : function (e) {
                    return e &&
                      "function" == typeof Symbol &&
                      e.constructor === Symbol &&
                      e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
                  }),
            r(e)
          );
        }
        function o(e, t) {
          var n = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var r = Object.getOwnPropertySymbols(e);
            (t &&
              (r = r.filter(function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable;
              })),
              n.push.apply(n, r));
          }
          return n;
        }
        function a(e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = null != arguments[t] ? arguments[t] : {};
            t % 2
              ? o(Object(n), !0).forEach(function (t) {
                  i(e, t, n[t]);
                })
              : Object.getOwnPropertyDescriptors
                ? Object.defineProperties(
                    e,
                    Object.getOwnPropertyDescriptors(n),
                  )
                : o(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                      e,
                      t,
                      Object.getOwnPropertyDescriptor(n, t),
                    );
                  });
          }
          return e;
        }
        function i(e, t, n) {
          return (
            (t = (function (e) {
              var t = (function (e, t) {
                if ("object" != r(e) || !e) return e;
                var n = e[Symbol.toPrimitive];
                if (void 0 !== n) {
                  var o = n.call(e, t || "default");
                  if ("object" != r(o)) return o;
                  throw new TypeError(
                    "@@toPrimitive must return a primitive value.",
                  );
                }
                return ("string" === t ? String : Number)(e);
              })(e, "string");
              return "symbol" == r(t) ? t : t + "";
            })(t)) in e
              ? Object.defineProperty(e, t, {
                  value: n,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
                })
              : (e[t] = n),
            e
          );
        }
        var s = n(3474).getClient;
        ((t.getCenters = function (e, t) {
          s()
            .query(
              'SELECT podmiot_id AS "centerId", nazwa as "name", skrot as "shortcut" FROM podmioty',
            )
            .then(function (e) {
              t.status(200).send(e.rows);
            })
            .catch(function (e) {
              (t
                .status(500)
                .send({
                  message: "Cannot GET centers from DB",
                  detailed_message: e,
                }),
                console.error(e));
            });
        }),
          (t.getCenterById = function (e, t) {
            var n = s(),
              r = e.params.centerId;
            n.query(
              'SELECT podmiot_id AS "centerId", nazwa as "name", skrot as "shortcut" FROM podmioty WHERE podmiot_id = $1',
              [r],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET center from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.getCenterByShortcut = function (e, t) {
            var n = s(),
              r = e.params.shortcut;
            n.query(
              'SELECT podmiot_id AS "centerId", nazwa as "name", skrot as "shortcut" FROM podmioty WHERE skrot ILIKE $1',
              [r],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET center from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.createCenter = function (e, t) {
            var n = s(),
              r = a({}, e.body);
            n.query("INSERT INTO podmioty VALUES (DEFAULT, $1, $2)", [
              r.name,
              r.shortcut,
            ])
              .then(function (e) {
                t.status(200).send();
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot INSERT center into DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.editCenter = function (e, t) {
            var n = s(),
              r = a({}, e.body);
            n.query(
              "UPDATE podmioty SET nazwa = $1, skrot = $2 WHERE podmiot_id = $3",
              [r.name, r.shortcut, r.centerId],
            )
              .then(function (e) {
                t.status(200).send();
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot UPDATE center in DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.deleteCenter = function (e, t) {
            var n = s(),
              r = a({}, e.body);
            n.query("DELETE FROM podmioty WHERE podmiot_id = $1", [r.centerId])
              .then(function () {
                t.status(200).send();
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot DELETE center from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }));
      },
      8278: (e, t, n) => {
        function r(e) {
          return (
            (r =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                    return typeof e;
                  }
                : function (e) {
                    return e &&
                      "function" == typeof Symbol &&
                      e.constructor === Symbol &&
                      e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
                  }),
            r(e)
          );
        }
        function o(e, t) {
          var n = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var r = Object.getOwnPropertySymbols(e);
            (t &&
              (r = r.filter(function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable;
              })),
              n.push.apply(n, r));
          }
          return n;
        }
        function a(e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = null != arguments[t] ? arguments[t] : {};
            t % 2
              ? o(Object(n), !0).forEach(function (t) {
                  i(e, t, n[t]);
                })
              : Object.getOwnPropertyDescriptors
                ? Object.defineProperties(
                    e,
                    Object.getOwnPropertyDescriptors(n),
                  )
                : o(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                      e,
                      t,
                      Object.getOwnPropertyDescriptor(n, t),
                    );
                  });
          }
          return e;
        }
        function i(e, t, n) {
          return (
            (t = (function (e) {
              var t = (function (e, t) {
                if ("object" != r(e) || !e) return e;
                var n = e[Symbol.toPrimitive];
                if (void 0 !== n) {
                  var o = n.call(e, t || "default");
                  if ("object" != r(o)) return o;
                  throw new TypeError(
                    "@@toPrimitive must return a primitive value.",
                  );
                }
                return ("string" === t ? String : Number)(e);
              })(e, "string");
              return "symbol" == r(t) ? t : t + "";
            })(t)) in e
              ? Object.defineProperty(e, t, {
                  value: n,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
                })
              : (e[t] = n),
            e
          );
        }
        var s = n(3474).getClient;
        ((t.getClinics = function (e, t) {
          s()
            .query(
              'SELECT poradnia_id AS "clinicId", nazwa as "name" FROM poradnie',
            )
            .then(function (e) {
              t.status(200).send(e.rows);
            })
            .catch(function (e) {
              (t
                .status(500)
                .send({
                  message: "Cannot GET clinics from DB",
                  detailed_message: e,
                }),
                console.error(e));
            });
        }),
          (t.getClinicById = function (e, t) {
            var n = s(),
              r = e.params.clinicId;
            n.query(
              'SELECT poradnia_id AS "clinicId", nazwa as "name" FROM poradnie WHERE poradnia_id = $1',
              [r],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET clinic from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.createClinic = function (e, t) {
            var n = s(),
              r = a({}, e.body);
            n.query("INSERT INTO poradnie VALUES (DEFAULT, $1)", [r.name])
              .then(function (e) {
                t.status(200).send();
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot INSERT clinic into DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.editClinic = function (e, t) {
            var n = s(),
              r = a({}, e.body);
            n.query("UPDATE poradnie SET nazwa = $1 WHERE poradnia_id = $2", [
              r.name,
              r.clinicId,
            ])
              .then(function (e) {
                t.status(200).send();
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot UPDATE clinic in DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.deleteClinic = function (e, t) {
            var n = s(),
              r = a({}, e.body);
            n.query("DELETE FROM poradnie WHERE poradnia_id = $1", [r.clinicId])
              .then(function () {
                t.status(200).send();
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot DELETE clinic from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }));
      },
      5067: (e, t, n) => {
        function r(e) {
          return (
            (r =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                    return typeof e;
                  }
                : function (e) {
                    return e &&
                      "function" == typeof Symbol &&
                      e.constructor === Symbol &&
                      e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
                  }),
            r(e)
          );
        }
        function o(e, t) {
          var n =
            ("undefined" != typeof Symbol && e[Symbol.iterator]) ||
            e["@@iterator"];
          if (!n) {
            if (
              Array.isArray(e) ||
              (n = (function (e, t) {
                if (e) {
                  if ("string" == typeof e) return a(e, t);
                  var n = {}.toString.call(e).slice(8, -1);
                  return (
                    "Object" === n && e.constructor && (n = e.constructor.name),
                    "Map" === n || "Set" === n
                      ? Array.from(e)
                      : "Arguments" === n ||
                          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                        ? a(e, t)
                        : void 0
                  );
                }
              })(e)) ||
              (t && e && "number" == typeof e.length)
            ) {
              n && (e = n);
              var r = 0,
                o = function () {};
              return {
                s: o,
                n: function () {
                  return r >= e.length
                    ? { done: !0 }
                    : { done: !1, value: e[r++] };
                },
                e: function (e) {
                  throw e;
                },
                f: o,
              };
            }
            throw new TypeError(
              "Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
            );
          }
          var i,
            s = !0,
            c = !1;
          return {
            s: function () {
              n = n.call(e);
            },
            n: function () {
              var e = n.next();
              return ((s = e.done), e);
            },
            e: function (e) {
              ((c = !0), (i = e));
            },
            f: function () {
              try {
                s || null == n.return || n.return();
              } finally {
                if (c) throw i;
              }
            },
          };
        }
        function a(e, t) {
          (null == t || t > e.length) && (t = e.length);
          for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
          return r;
        }
        function i(e, t) {
          var n = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var r = Object.getOwnPropertySymbols(e);
            (t &&
              (r = r.filter(function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable;
              })),
              n.push.apply(n, r));
          }
          return n;
        }
        function s(e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = null != arguments[t] ? arguments[t] : {};
            t % 2
              ? i(Object(n), !0).forEach(function (t) {
                  c(e, t, n[t]);
                })
              : Object.getOwnPropertyDescriptors
                ? Object.defineProperties(
                    e,
                    Object.getOwnPropertyDescriptors(n),
                  )
                : i(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                      e,
                      t,
                      Object.getOwnPropertyDescriptor(n, t),
                    );
                  });
          }
          return e;
        }
        function c(e, t, n) {
          return (
            (t = (function (e) {
              var t = (function (e, t) {
                if ("object" != r(e) || !e) return e;
                var n = e[Symbol.toPrimitive];
                if (void 0 !== n) {
                  var o = n.call(e, t || "default");
                  if ("object" != r(o)) return o;
                  throw new TypeError(
                    "@@toPrimitive must return a primitive value.",
                  );
                }
                return ("string" === t ? String : Number)(e);
              })(e, "string");
              return "symbol" == r(t) ? t : t + "";
            })(t)) in e
              ? Object.defineProperty(e, t, {
                  value: n,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
                })
              : (e[t] = n),
            e
          );
        }
        var u = n(3474).getClient;
        ((t.getDesks = function (e, t) {
          u()
            .query(
              'SELECT s.stanowisko_id "deskId", s.nazwa "name", s.numer_seryjny_led "LEDSerialNumber", s.adres_hub_led "LEDHubAddress", s.panel_limitow "limitPanel",\n      json_build_object(\'centerId\', p.podmiot_id, \'name\', p.nazwa, \'shortcut\', p.skrot) as center,\n      json_agg(json_build_object(\'ticketClassId\', g.grupa_biletowa_id, \'name\', g.nazwa, \'mark\', g.oznaczenie)) as ticketClasses \n      FROM stanowiska s\n      LEFT JOIN "podmioty" p ON p.podmiot_id = s.podmiot_id\n      LEFT JOIN "stanowiska_grupy_biletowe" sg ON sg.stanowisko_id = s.stanowisko_id\n      LEFT JOIN "grupy_biletowe" g ON sg.grupa_biletowa_id = g.grupa_biletowa_id\n      GROUP BY s.stanowisko_id, p.podmiot_id',
            )
            .then(function (e) {
              t.status(200).send(e.rows);
            })
            .catch(function (e) {
              (t
                .status(500)
                .send({
                  message: "Cannot GET Desks from DB",
                  detailed_message: e,
                }),
                console.error(e));
            });
        }),
          (t.getDeskById = function (e, t) {
            var n = u(),
              r = e.params.deskId;
            n.query(
              'SELECT s.stanowisko_id "deskId", s.nazwa "name", s.numer_seryjny_led "LEDSerialNumber", s.adres_hub_led "LEDHubAddress",s.panel_limitow "limitPanel",\n      json_build_object(\'centerId\', p.podmiot_id, \'name\', p.nazwa, \'shortcut\', p.skrot) as center,\n      json_agg(json_build_object(\'ticketClassId\', g.grupa_biletowa_id, \'name\', g.nazwa, \'mark\', g.oznaczenie, \'limit\', g.limit_biletow)) as ticketClasses\n      FROM stanowiska s\n      LEFT JOIN "podmioty" p on p.podmiot_id = s.podmiot_id\n      LEFT JOIN "stanowiska_grupy_biletowe" sg ON sg.stanowisko_id = s.stanowisko_id\n      LEFT JOIN "grupy_biletowe" g ON sg.grupa_biletowa_id = g.grupa_biletowa_id\n      WHERE s.stanowisko_id = $1\n      GROUP BY s.stanowisko_id, p.podmiot_id',
              [r],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET Desk from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.createDesk = function (e, t) {
            var n = u(),
              r = s({}, e.body),
              a = r.ticketclasses;
            n.query(
              "INSERT INTO stanowiska(stanowisko_id, nazwa, podmiot_id, numer_seryjny_led, adres_hub_led, panel_limitow) VALUES (DEFAULT, $1, $2, $3, $4, $5) RETURNING stanowisko_id",
              [
                r.name,
                r.center.centerId,
                r.LEDSerialNumber,
                r.LEDHubAddress,
                r.limitPanel,
              ],
            )
              .then(function (e) {
                console.log(e.rows);
                var r,
                  i = o(a);
                try {
                  for (i.s(); !(r = i.n()).done; ) {
                    var s = r.value;
                    n.query(
                      "INSERT INTO stanowiska_grupy_biletowe(stanowisko_id, grupa_biletowa_id) VALUES ($1, $2)",
                      [e.rows[0].stanowisko_id, s.ticketClassId],
                    )
                      .then(function () {
                        t.status(200).send();
                      })
                      .catch(function (e) {
                        (t
                          .status(500)
                          .send({
                            message: "Cannot Append Ticket Class into DB",
                            detailed_message: e,
                          }),
                          console.error(e));
                      });
                  }
                } catch (e) {
                  i.e(e);
                } finally {
                  i.f();
                }
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot INSERT Desk into DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.editDesk = function (e, t) {
            var n = u(),
              r = s({}, e.body);
            n.query(
              "DELETE FROM stanowiska_grupy_biletowe WHERE stanowisko_id = $1",
              [r.deskId],
            );
            var a,
              i = o(r.ticketclasses);
            try {
              for (i.s(); !(a = i.n()).done; ) {
                var c = a.value;
                n.query(
                  "INSERT INTO stanowiska_grupy_biletowe(stanowisko_id, grupa_biletowa_id) VALUES ($1, $2)",
                  [r.deskId, c.ticketClassId],
                );
              }
            } catch (e) {
              i.e(e);
            } finally {
              i.f();
            }
            n.query(
              "UPDATE stanowiska SET nazwa = $1, podmiot_id = $2, numer_seryjny_led = $3, adres_hub_led = $4, panel_limitow = $5 WHERE stanowisko_id = $6",
              [
                r.name,
                r.center.centerId,
                r.LEDSerialNumber,
                r.LEDHubAddress,
                r.limitPanel,
                r.deskId,
              ],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot UPDATE Desk in DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.deleteDesk = function (e, t) {
            var n = u(),
              r = s({}, e.body);
            (n.query(
              "DELETE FROM stanowiska_grupy_biletowe WHERE stanowisko_id = $1",
              [r.deskId],
            ),
              n
                .query("DELETE FROM stanowiska WHERE stanowisko_id = $1", [
                  r.deskId,
                ])
                .then(function () {
                  t.status(200).send({ message: "Desk deleted successfully" });
                })
                .catch(function (e) {
                  (t
                    .status(500)
                    .send({
                      message: "Cannot DELETE Desk from DB",
                      detailed_message: e,
                    }),
                    console.error(e));
                }));
          }));
      },
      7353: (e, t, n) => {
        var r = n(3474).getClient;
        ((t.getDoctors = function (e, t) {
          r()
            .query(
              'SELECT lekarz_id AS "doctorId", nazwa as "name" FROM lekarze',
            )
            .then(function (e) {
              t.status(200).send(e.rows);
            })
            .catch(function (e) {
              (t
                .status(500)
                .send({
                  message: "Cannot GET doctors from DB",
                  detailed_message: e,
                }),
                console.error(e));
            });
        }),
          (t.getDoctorById = function (e, t) {
            var n = r(),
              o = e.params.doctorId;
            n.query(
              'SELECT lekarz_id AS "doctorId", nazwa as "name" FROM lekarze WHERE lekarz_id = $1',
              [o],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET doctor from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.createDoctor = function (e, t) {
            var n = r(),
              o = e.body.name;
            n.query("INSERT INTO lekarze VALUES (DEFAULT, $1)", [o])
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot INSERT doctor into DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.editDoctor = function (e, t) {
            var n = r(),
              o = e.body.name,
              a = e.body.doctorId;
            n.query("UPDATE lekarze SET nazwa = $1 WHERE lekarz_id = $2", [
              o,
              a,
            ])
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot UPDATE doctor in DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.deleteDoctor = function (e, t) {
            var n = r(),
              o = e.body.doctorId;
            n.query("DELETE FROM lekarze WHERE lekarz_id = $1", [o])
              .then(function () {
                t.status(200).send({ message: "Doctor deleted successfully" });
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot DELETE doctor from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }));
      },
      2072: (e, t, n) => {
        var r = n(3474).getClient;
        ((t.getFileById = function (e, t) {
          var n = r(),
            o = e.params.fileId;
          n.query(
            'SELECT plik_id AS "fileId", nazwa as "name", nazwa_oryginalna as "originalName", typ_pliku as "fileType", link as "path" FROM pliki WHERE plik_id = $1',
            [o],
          )
            .then(function (e) {
              t.status(200).send(e.rows);
            })
            .catch(function (e) {
              (t
                .status(500)
                .send({
                  message: "Cannot GET lab from DB",
                  detailed_message: e,
                }),
                console.error(e));
            });
        }),
          (t.createFile = function (e, t, n) {
            var o = r(),
              a = t.locals.path,
              i = t.locals.fileName,
              s = t.locals.orginalFileName,
              c = t.locals.fileType;
            o.query(
              'INSERT INTO pliki (plik_id, nazwa, nazwa_oryginalna, typ_pliku, link) VALUES (DEFAULT, $1, $2, $3, $4) RETURNING plik_id AS "fileId" ',
              [i, s, c, a],
            )
              .then(function (e) {
                ((t.locals.fileId = e.rows[0].fileId), n());
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot INSERT files into DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.editFile = function (e, t, n) {
            var o = r(),
              a = e.body.fileId,
              i = t.locals.path,
              s = t.locals.fileName,
              c = t.locals.fileType,
              u = t.locals.orginalFileName;
            null == i || null == s
              ? n()
              : o
                  .query(
                    "UPDATE pliki SET nazwa = $1, nazwa_oryginalna = $2, link = $3, typ_pliku = $4 WHERE plik_id = $5",
                    [s, u, i, c, a],
                  )
                  .then(function () {
                    n();
                  })
                  .catch(function (e) {
                    (t
                      .status(500)
                      .send({
                        message: "Cannot UPDATE file in DB",
                        detailed_message: e,
                      }),
                      console.error(e));
                  });
          }),
          (t.deleteFile = function (e, t, n) {
            var o = r(),
              a = t.locals.fileId;
            o.query("DELETE FROM pliki WHERE plik_id = $1 RETURNING nazwa", [a])
              .then(function (e) {
                ((t.locals.fileName = e.rows[0].nazwa), n());
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot DELETE file from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }));
      },
      9155: (e, t, n) => {
        function r(e) {
          return (
            (r =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                    return typeof e;
                  }
                : function (e) {
                    return e &&
                      "function" == typeof Symbol &&
                      e.constructor === Symbol &&
                      e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
                  }),
            r(e)
          );
        }
        function o() {
          "use strict";
          o = function () {
            return t;
          };
          var e,
            t = {},
            n = Object.prototype,
            a = n.hasOwnProperty,
            i =
              Object.defineProperty ||
              function (e, t, n) {
                e[t] = n.value;
              },
            s = "function" == typeof Symbol ? Symbol : {},
            c = s.iterator || "@@iterator",
            u = s.asyncIterator || "@@asyncIterator",
            l = s.toStringTag || "@@toStringTag";
          function d(e, t, n) {
            return (
              Object.defineProperty(e, t, {
                value: n,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              }),
              e[t]
            );
          }
          try {
            d({}, "");
          } catch (e) {
            d = function (e, t, n) {
              return (e[t] = n);
            };
          }
          function f(e, t, n, r) {
            var o = t && t.prototype instanceof w ? t : w,
              a = Object.create(o.prototype),
              s = new L(r || []);
            return (i(a, "_invoke", { value: I(e, n, s) }), a);
          }
          function y(e, t, n) {
            try {
              return { type: "normal", arg: e.call(t, n) };
            } catch (e) {
              return { type: "throw", arg: e };
            }
          }
          t.wrap = f;
          var p = "suspendedStart",
            m = "suspendedYield",
            g = "executing",
            h = "completed",
            b = {};
          function w() {}
          function E() {}
          function _() {}
          var k = {};
          d(k, c, function () {
            return this;
          });
          var v = Object.getPrototypeOf,
            T = v && v(v(N([])));
          T && T !== n && a.call(T, c) && (k = T);
          var S = (_.prototype = w.prototype = Object.create(k));
          function O(e) {
            ["next", "throw", "return"].forEach(function (t) {
              d(e, t, function (e) {
                return this._invoke(t, e);
              });
            });
          }
          function A(e, t) {
            function n(o, i, s, c) {
              var u = y(e[o], e, i);
              if ("throw" !== u.type) {
                var l = u.arg,
                  d = l.value;
                return d && "object" == r(d) && a.call(d, "__await")
                  ? t.resolve(d.__await).then(
                      function (e) {
                        n("next", e, s, c);
                      },
                      function (e) {
                        n("throw", e, s, c);
                      },
                    )
                  : t.resolve(d).then(
                      function (e) {
                        ((l.value = e), s(l));
                      },
                      function (e) {
                        return n("throw", e, s, c);
                      },
                    );
              }
              c(u.arg);
            }
            var o;
            i(this, "_invoke", {
              value: function (e, r) {
                function a() {
                  return new t(function (t, o) {
                    n(e, r, t, o);
                  });
                }
                return (o = o ? o.then(a, a) : a());
              },
            });
          }
          function I(t, n, r) {
            var o = p;
            return function (a, i) {
              if (o === g) throw Error("Generator is already running");
              if (o === h) {
                if ("throw" === a) throw i;
                return { value: e, done: !0 };
              }
              for (r.method = a, r.arg = i; ; ) {
                var s = r.delegate;
                if (s) {
                  var c = D(s, r);
                  if (c) {
                    if (c === b) continue;
                    return c;
                  }
                }
                if ("next" === r.method) r.sent = r._sent = r.arg;
                else if ("throw" === r.method) {
                  if (o === p) throw ((o = h), r.arg);
                  r.dispatchException(r.arg);
                } else "return" === r.method && r.abrupt("return", r.arg);
                o = g;
                var u = y(t, n, r);
                if ("normal" === u.type) {
                  if (((o = r.done ? h : m), u.arg === b)) continue;
                  return { value: u.arg, done: r.done };
                }
                "throw" === u.type &&
                  ((o = h), (r.method = "throw"), (r.arg = u.arg));
              }
            };
          }
          function D(t, n) {
            var r = n.method,
              o = t.iterator[r];
            if (o === e)
              return (
                (n.delegate = null),
                ("throw" === r &&
                  t.iterator.return &&
                  ((n.method = "return"),
                  (n.arg = e),
                  D(t, n),
                  "throw" === n.method)) ||
                  ("return" !== r &&
                    ((n.method = "throw"),
                    (n.arg = new TypeError(
                      "The iterator does not provide a '" + r + "' method",
                    )))),
                b
              );
            var a = y(o, t.iterator, n.arg);
            if ("throw" === a.type)
              return (
                (n.method = "throw"),
                (n.arg = a.arg),
                (n.delegate = null),
                b
              );
            var i = a.arg;
            return i
              ? i.done
                ? ((n[t.resultName] = i.value),
                  (n.next = t.nextLoc),
                  "return" !== n.method && ((n.method = "next"), (n.arg = e)),
                  (n.delegate = null),
                  b)
                : i
              : ((n.method = "throw"),
                (n.arg = new TypeError("iterator result is not an object")),
                (n.delegate = null),
                b);
          }
          function C(e) {
            var t = { tryLoc: e[0] };
            (1 in e && (t.catchLoc = e[1]),
              2 in e && ((t.finallyLoc = e[2]), (t.afterLoc = e[3])),
              this.tryEntries.push(t));
          }
          function R(e) {
            var t = e.completion || {};
            ((t.type = "normal"), delete t.arg, (e.completion = t));
          }
          function L(e) {
            ((this.tryEntries = [{ tryLoc: "root" }]),
              e.forEach(C, this),
              this.reset(!0));
          }
          function N(t) {
            if (t || "" === t) {
              var n = t[c];
              if (n) return n.call(t);
              if ("function" == typeof t.next) return t;
              if (!isNaN(t.length)) {
                var o = -1,
                  i = function n() {
                    for (; ++o < t.length; )
                      if (a.call(t, o))
                        return ((n.value = t[o]), (n.done = !1), n);
                    return ((n.value = e), (n.done = !0), n);
                  };
                return (i.next = i);
              }
            }
            throw new TypeError(r(t) + " is not iterable");
          }
          return (
            (E.prototype = _),
            i(S, "constructor", { value: _, configurable: !0 }),
            i(_, "constructor", { value: E, configurable: !0 }),
            (E.displayName = d(_, l, "GeneratorFunction")),
            (t.isGeneratorFunction = function (e) {
              var t = "function" == typeof e && e.constructor;
              return (
                !!t &&
                (t === E || "GeneratorFunction" === (t.displayName || t.name))
              );
            }),
            (t.mark = function (e) {
              return (
                Object.setPrototypeOf
                  ? Object.setPrototypeOf(e, _)
                  : ((e.__proto__ = _), d(e, l, "GeneratorFunction")),
                (e.prototype = Object.create(S)),
                e
              );
            }),
            (t.awrap = function (e) {
              return { __await: e };
            }),
            O(A.prototype),
            d(A.prototype, u, function () {
              return this;
            }),
            (t.AsyncIterator = A),
            (t.async = function (e, n, r, o, a) {
              void 0 === a && (a = Promise);
              var i = new A(f(e, n, r, o), a);
              return t.isGeneratorFunction(n)
                ? i
                : i.next().then(function (e) {
                    return e.done ? e.value : i.next();
                  });
            }),
            O(S),
            d(S, l, "Generator"),
            d(S, c, function () {
              return this;
            }),
            d(S, "toString", function () {
              return "[object Generator]";
            }),
            (t.keys = function (e) {
              var t = Object(e),
                n = [];
              for (var r in t) n.push(r);
              return (
                n.reverse(),
                function e() {
                  for (; n.length; ) {
                    var r = n.pop();
                    if (r in t) return ((e.value = r), (e.done = !1), e);
                  }
                  return ((e.done = !0), e);
                }
              );
            }),
            (t.values = N),
            (L.prototype = {
              constructor: L,
              reset: function (t) {
                if (
                  ((this.prev = 0),
                  (this.next = 0),
                  (this.sent = this._sent = e),
                  (this.done = !1),
                  (this.delegate = null),
                  (this.method = "next"),
                  (this.arg = e),
                  this.tryEntries.forEach(R),
                  !t)
                )
                  for (var n in this)
                    "t" === n.charAt(0) &&
                      a.call(this, n) &&
                      !isNaN(+n.slice(1)) &&
                      (this[n] = e);
              },
              stop: function () {
                this.done = !0;
                var e = this.tryEntries[0].completion;
                if ("throw" === e.type) throw e.arg;
                return this.rval;
              },
              dispatchException: function (t) {
                if (this.done) throw t;
                var n = this;
                function r(r, o) {
                  return (
                    (s.type = "throw"),
                    (s.arg = t),
                    (n.next = r),
                    o && ((n.method = "next"), (n.arg = e)),
                    !!o
                  );
                }
                for (var o = this.tryEntries.length - 1; o >= 0; --o) {
                  var i = this.tryEntries[o],
                    s = i.completion;
                  if ("root" === i.tryLoc) return r("end");
                  if (i.tryLoc <= this.prev) {
                    var c = a.call(i, "catchLoc"),
                      u = a.call(i, "finallyLoc");
                    if (c && u) {
                      if (this.prev < i.catchLoc) return r(i.catchLoc, !0);
                      if (this.prev < i.finallyLoc) return r(i.finallyLoc);
                    } else if (c) {
                      if (this.prev < i.catchLoc) return r(i.catchLoc, !0);
                    } else {
                      if (!u)
                        throw Error("try statement without catch or finally");
                      if (this.prev < i.finallyLoc) return r(i.finallyLoc);
                    }
                  }
                }
              },
              abrupt: function (e, t) {
                for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                  var r = this.tryEntries[n];
                  if (
                    r.tryLoc <= this.prev &&
                    a.call(r, "finallyLoc") &&
                    this.prev < r.finallyLoc
                  ) {
                    var o = r;
                    break;
                  }
                }
                o &&
                  ("break" === e || "continue" === e) &&
                  o.tryLoc <= t &&
                  t <= o.finallyLoc &&
                  (o = null);
                var i = o ? o.completion : {};
                return (
                  (i.type = e),
                  (i.arg = t),
                  o
                    ? ((this.method = "next"), (this.next = o.finallyLoc), b)
                    : this.complete(i)
                );
              },
              complete: function (e, t) {
                if ("throw" === e.type) throw e.arg;
                return (
                  "break" === e.type || "continue" === e.type
                    ? (this.next = e.arg)
                    : "return" === e.type
                      ? ((this.rval = this.arg = e.arg),
                        (this.method = "return"),
                        (this.next = "end"))
                      : "normal" === e.type && t && (this.next = t),
                  b
                );
              },
              finish: function (e) {
                for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                  var n = this.tryEntries[t];
                  if (n.finallyLoc === e)
                    return (this.complete(n.completion, n.afterLoc), R(n), b);
                }
              },
              catch: function (e) {
                for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                  var n = this.tryEntries[t];
                  if (n.tryLoc === e) {
                    var r = n.completion;
                    if ("throw" === r.type) {
                      var o = r.arg;
                      R(n);
                    }
                    return o;
                  }
                }
                throw Error("illegal catch attempt");
              },
              delegateYield: function (t, n, r) {
                return (
                  (this.delegate = {
                    iterator: N(t),
                    resultName: n,
                    nextLoc: r,
                  }),
                  "next" === this.method && (this.arg = e),
                  b
                );
              },
            }),
            t
          );
        }
        function a(e, t, n, r, o, a, i) {
          try {
            var s = e[a](i),
              c = s.value;
          } catch (e) {
            return void n(e);
          }
          s.done ? t(c) : Promise.resolve(c).then(r, o);
        }
        var i = n(3903).v4,
          s = n(9288),
          c = n(9896).promises,
          u = n(6928);
        ((t.uploadFile = (function () {
          var e,
            t =
              ((e = o().mark(function e(t, n, r) {
                var a, l, d, f, y, p, m, g, h, b, w;
                return o().wrap(
                  function (e) {
                    for (;;)
                      switch ((e.prev = e.next)) {
                        case 0:
                          if (((e.prev = 0), t.file)) {
                            e.next = 3;
                            break;
                          }
                          return e.abrupt(
                            "return",
                            n
                              .status(400)
                              .send({
                                message:
                                  "No file uploaded or invalid file type.",
                              }),
                          );
                        case 3:
                          if (
                            ((a = t.file.mimetype.startsWith("image")),
                            (l = t.file.mimetype.startsWith("video")),
                            (d = t.file),
                            (f = d.originalname),
                            (y = d.path),
                            (p = d.destination),
                            (m = i()),
                            !a)
                          ) {
                            e.next = 20;
                            break;
                          }
                          return (
                            (g = "".concat(m, ".webp")),
                            (h = u.join(p, g)),
                            (e.next = 12),
                            s(y).webp({ quality: 20 }).toFile(h)
                          );
                        case 12:
                          return (
                            (n.locals.path = ""
                              .concat(t.protocol, "://")
                              .concat(t.get("host"), "/uploads/")
                              .concat(g)),
                            (n.locals.orginalFileName = f),
                            (n.locals.fileName = g),
                            (n.locals.fileType = "image"),
                            (e.next = 18),
                            c.unlink(y)
                          );
                        case 18:
                          e.next = 34;
                          break;
                        case 20:
                          if (!l) {
                            e.next = 33;
                            break;
                          }
                          return (
                            (b = "".concat(m, ".mp4")),
                            (w = u.join(p, b)),
                            (e.next = 25),
                            c.copyFile(y, w)
                          );
                        case 25:
                          return ((e.next = 27), c.unlink(y));
                        case 27:
                          ((n.locals.path = ""
                            .concat(t.protocol, "://")
                            .concat(t.get("host"), "/uploads/")
                            .concat(b)),
                            (n.locals.orginalFileName = f),
                            (n.locals.fileName = b),
                            (n.locals.fileType = "video"),
                            (e.next = 34));
                          break;
                        case 33:
                          return e.abrupt(
                            "return",
                            n
                              .status(400)
                              .send({ message: "Unsupported file type." }),
                          );
                        case 34:
                          (r(), (e.next = 41));
                          break;
                        case 37:
                          ((e.prev = 37),
                            (e.t0 = e.catch(0)),
                            console.error("Error handling file upload:", e.t0),
                            n
                              .status(500)
                              .send({ message: "Internal Server Error." }));
                        case 41:
                        case "end":
                          return e.stop();
                      }
                  },
                  e,
                  null,
                  [[0, 37]],
                );
              })),
              function () {
                var t = this,
                  n = arguments;
                return new Promise(function (r, o) {
                  var i = e.apply(t, n);
                  function s(e) {
                    a(i, r, o, s, c, "next", e);
                  }
                  function c(e) {
                    a(i, r, o, s, c, "throw", e);
                  }
                  s(void 0);
                });
              });
          return function (e, n, r) {
            return t.apply(this, arguments);
          };
        })()),
          (t.removeFile = function (e, t) {
            try {
              var n = t.locals.fileName,
                r = u.join(__dirname, "../../uploads"),
                o = u.join(r, n);
              (c.unlink(o),
                t.status(200).send({ message: "File deleted successfully" }));
            } catch (e) {
              (t.status(500).send({ message: "Error deleting file." }),
                console.error("Error deleting file:", e));
            }
          }));
      },
      8434: (e, t, n) => {
        function r(e) {
          return (
            (r =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                    return typeof e;
                  }
                : function (e) {
                    return e &&
                      "function" == typeof Symbol &&
                      e.constructor === Symbol &&
                      e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
                  }),
            r(e)
          );
        }
        function o(e, t) {
          var n = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var r = Object.getOwnPropertySymbols(e);
            (t &&
              (r = r.filter(function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable;
              })),
              n.push.apply(n, r));
          }
          return n;
        }
        function a(e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = null != arguments[t] ? arguments[t] : {};
            t % 2
              ? o(Object(n), !0).forEach(function (t) {
                  i(e, t, n[t]);
                })
              : Object.getOwnPropertyDescriptors
                ? Object.defineProperties(
                    e,
                    Object.getOwnPropertyDescriptors(n),
                  )
                : o(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                      e,
                      t,
                      Object.getOwnPropertyDescriptor(n, t),
                    );
                  });
          }
          return e;
        }
        function i(e, t, n) {
          return (
            (t = (function (e) {
              var t = (function (e, t) {
                if ("object" != r(e) || !e) return e;
                var n = e[Symbol.toPrimitive];
                if (void 0 !== n) {
                  var o = n.call(e, t || "default");
                  if ("object" != r(o)) return o;
                  throw new TypeError(
                    "@@toPrimitive must return a primitive value.",
                  );
                }
                return ("string" === t ? String : Number)(e);
              })(e, "string");
              return "symbol" == r(t) ? t : t + "";
            })(t)) in e
              ? Object.defineProperty(e, t, {
                  value: n,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
                })
              : (e[t] = n),
            e
          );
        }
        var s = n(3474).getClient;
        ((t.getInfoScreens = function (e, t) {
          s()
            .query(
              'SELECT ekran_informacyjny_id AS "infoScreenId", tytul as "title", opis as "description", json_build_object(\'centerId\', podmiot_id, \'name\', nazwa) AS "center" FROM ekrany_informacyjne LEFT JOIN podmioty USING(podmiot_id)',
            )
            .then(function (e) {
              t.status(200).send(e.rows);
            })
            .catch(function (e) {
              (t
                .status(500)
                .send({
                  message: "Cannot GET info screens from DB",
                  detailed_message: e,
                }),
                console.error(e));
            });
        }),
          (t.getInfoScreenById = function (e, t) {
            var n = s(),
              r = e.params.id;
            n.query(
              'SELECT ekran_informacyjny_id AS "infoScreenId", tytul as "title", opis as "description", json_build_object(\'centerId\', podmiot_id, \'name\', nazwa) AS "center" FROM ekrany_informacyjne LEFT JOIN podmioty USING(podmiot_id) WHERE ekran_informacyjny_id = $1',
              [r],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET info screen from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.createInfoScreen = function (e, t) {
            var n = s(),
              r = a({}, e.body);
            n.query(
              "INSERT INTO ekrany_informacyjne VALUES (DEFAULT, $1, $2, $3)",
              [r.title, r.description, r.center.centerId],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot INSERT info screen into DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.editInfoScreen = function (e, t) {
            var n = s(),
              r = a({}, e.body);
            n.query(
              "UPDATE ekrany_informacyjne SET tytul = $1, opis = $2, podmiot_id = $3 WHERE ekran_informacyjny_id = $4",
              [r.title, r.description, r.center.centerId, r.infoScreenId],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot UPDATE info screen in DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.deleteInfoScreen = function (e, t) {
            var n = s(),
              r = a({}, e.body);
            n.query(
              "DELETE FROM ekrany_informacyjne WHERE ekran_informacyjny_id = $1",
              [r.infoScreenId],
            )
              .then(function () {
                t.status(200).send({
                  message: "info screen deleted successfully",
                });
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot DELETE info screen from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }));
      },
      30: (e, t, n) => {
        function r(e) {
          return (
            (r =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                    return typeof e;
                  }
                : function (e) {
                    return e &&
                      "function" == typeof Symbol &&
                      e.constructor === Symbol &&
                      e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
                  }),
            r(e)
          );
        }
        function o(e, t) {
          var n = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var r = Object.getOwnPropertySymbols(e);
            (t &&
              (r = r.filter(function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable;
              })),
              n.push.apply(n, r));
          }
          return n;
        }
        function a(e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = null != arguments[t] ? arguments[t] : {};
            t % 2
              ? o(Object(n), !0).forEach(function (t) {
                  i(e, t, n[t]);
                })
              : Object.getOwnPropertyDescriptors
                ? Object.defineProperties(
                    e,
                    Object.getOwnPropertyDescriptors(n),
                  )
                : o(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                      e,
                      t,
                      Object.getOwnPropertyDescriptor(n, t),
                    );
                  });
          }
          return e;
        }
        function i(e, t, n) {
          return (
            (t = (function (e) {
              var t = (function (e, t) {
                if ("object" != r(e) || !e) return e;
                var n = e[Symbol.toPrimitive];
                if (void 0 !== n) {
                  var o = n.call(e, t || "default");
                  if ("object" != r(o)) return o;
                  throw new TypeError(
                    "@@toPrimitive must return a primitive value.",
                  );
                }
                return ("string" === t ? String : Number)(e);
              })(e, "string");
              return "symbol" == r(t) ? t : t + "";
            })(t)) in e
              ? Object.defineProperty(e, t, {
                  value: n,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
                })
              : (e[t] = n),
            e
          );
        }
        var s = n(3474).getClient;
        ((t.getLabels = function (e, t) {
          s()
            .query(
              'SELECT e.etykieta_id AS "labelId", e.tytul as "title", e.naglowek as "header", e.wiadomosc AS "message", json_build_object(\'centerId\', p.podmiot_id, \'name\', p.nazwa, \'shortcut\', p.skrot) as center FROM etykiety e LEFT JOIN podmioty p USING(podmiot_id)',
            )
            .then(function (e) {
              t.status(200).send(e.rows);
            })
            .catch(function (e) {
              (t
                .status(500)
                .send({
                  message: "Cannot GET labels from DB",
                  detailed_message: e,
                }),
                console.error(e));
            });
        }),
          (t.getLabelById = function (e, t) {
            var n = s(),
              r = e.params.id;
            n.query(
              'SELECT e.etykieta_id AS "labelId", e.tytul as "title", e.naglowek as "header", e.wiadomosc AS "message", json_build_object(\'centerId\', p.podmiot_id, \'name\', p.nazwa, \'shortcut\', p.skrot) as center FROM etykiety e LEFT JOIN podmioty p USING(podmiot_id) WHERE etykieta_id = $1',
              [r],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET label from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.getLabelByCenterId = function (e, t) {
            var n = s(),
              r = e.params.centerId;
            n.query(
              'SELECT e.etykieta_id AS "labelId", e.tytul as "title", e.naglowek as "header", e.wiadomosc AS "message", json_build_object(\'centerId\', p.podmiot_id, \'name\', p.nazwa, \'shortcut\', p.skrot) as center FROM etykiety e LEFT JOIN podmioty p USING(podmiot_id) WHERE e.podmiot_id = $1',
              [r],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET label from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.getLabelByShortcut = function (e, t) {
            var n = s(),
              r = e.params.shortcut;
            n.query(
              'SELECT e.etykieta_id AS "labelId", e.tytul as "title", e.naglowek as "header", e.wiadomosc AS "message", json_build_object(\'centerId\', p.podmiot_id, \'name\', p.nazwa, \'shortcut\', p.skrot) as center FROM etykiety e LEFT JOIN podmioty p USING(podmiot_id) WHERE e.podmiot_id IN (SELECT podmiot_id FROM podmioty WHERE skrot = $1)',
              [r],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET label from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.createLabel = function (e, t) {
            var n = s(),
              r = a({}, e.body);
            n.query("INSERT INTO etykiety VALUES (DEFAULT, $1, $2, $3, $4)", [
              r.title,
              r.header,
              r.message,
              r.center.centerId,
            ])
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot INSERT label into DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.editLabel = function (e, t) {
            var n = s(),
              r = a({}, e.body);
            n.query(
              "UPDATE etykiety SET tytul = $1, naglowek = $2, wiadomosc = $3, podmiot_id = $4 WHERE etykieta_id = $5",
              [r.title, r.header, r.message, r.center.centerId, r.labelId],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot UPDATE label in DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.deleteLabel = function (e, t) {
            var n = s(),
              r = a({}, e.body);
            n.query("DELETE FROM etykiety WHERE etykieta_id = $1", [r.labelId])
              .then(function () {
                t.status(200).send({ message: "Label deleted successfully" });
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot DELETE label from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }));
      },
      787: (e, t, n) => {
        var r = n(3474).getClient,
          o = n(8938);
        ((t.getDisplays = function (e, t) {
          r()
            .query(
              'SELECT wysw_id AS "displayId", wysw_nr_seryjny AS "serialNumber", hub_adres AS "hubAddress", gabinet_numer AS "officeNumber" FROM wyswietlacze_led',
            )
            .then(function (e) {
              t.status(200).send(e.rows);
            })
            .catch(function (e) {
              (t
                .status(500)
                .send({
                  message: "Cannot GET displays from DB",
                  detailed_message: e,
                }),
                console.error(e));
            });
        }),
          (t.getDisplayById = function (e, t) {
            var n = r(),
              o = e.params.displayId;
            n.query(
              'SELECT wysw_id AS "displayId", wysw_nr_seryjny AS "serialNumber", hub_adres AS "hubAddress", gabinet_numer AS "officeNumber" FROM wyswietlacze_led WHERE wysw_id = $1',
              [o],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET display from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.getDisplayByOffice = function (e, t) {
            var n = r(),
              o = e.params.officeNumber;
            n.query(
              'SELECT wysw_id AS "displayId", wysw_nr_seryjny AS "serialNumber", hub_adres AS "hubAddress", gabinet_numer AS "officeNumber" FROM wyswietlacze_led WHERE gabinet_numer = $1',
              [o],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET display from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.createDisplay = function (e, t) {
            var n = r(),
              o = e.body.serialNumber,
              a = e.body.hubAddress,
              i = e.body.officeNumber;
            (console.log("Test"),
              n
                .query(
                  "INSERT INTO wyswietlacze_led VALUES (DEFAULT, $1, $2, $3)",
                  [o, a, i],
                )
                .then(function (e) {
                  t.status(200).send(e.rows);
                })
                .catch(function (e) {
                  (t
                    .status(500)
                    .send({
                      message: "Cannot INSERT office into DB",
                      detailed_message: e,
                    }),
                    console.error(e));
                }));
          }),
          (t.editDisplay = function (e, t) {
            var n = r(),
              o = e.body.displayId,
              a = e.body.serialNumber,
              i = e.body.hubAddress,
              s = e.body.officeNumber;
            n.query(
              "UPDATE wyswietlacze_led SET wysw_nr_seryjny = $1, hub_adres = $2, gabinet_numer = $3 WHERE wysw_id = $4",
              [a, i, s, o],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot UPDATE display in DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.deleteDisplay = function (e, t) {
            var n = r(),
              o = e.body.displayId;
            n.query("DELETE FROM wyswietlacze_led WHERE wysw_id = $1", [o])
              .then(function () {
                t.status(200).send({ message: "Display deleted successfully" });
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot DELETE display from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.sendTicketToDisplay = function (e, t, n) {
            (console.log(
              "Sending ticket: "
                .concat(t.number, " to display: ")
                .concat(e.LEDSerialNumber, " on address: ")
                .concat(e.LEDHubAddress, " blink: ")
                .concat(n, " narrow: true"),
            ),
              o({
                method: "post",
                url: process.env.DISPLAY_URL,
                headers: { "Content-Type": "application/json" },
                data: {
                  id: 1,
                  method: "show",
                  params: {
                    address: e.LEDHubAddress,
                    display: e.LEDSerialNumber,
                    ticket: t.number,
                    prefix: t.mark,
                    narrow: !0,
                    workplace: 123,
                    direction: 2,
                    blink: n,
                    bold: !1,
                    displayType: "workplace",
                  },
                },
              }).catch(function (e) {
                console.error(e);
              }));
          }),
          (t.sendClearToDisplay = function (e) {
            (console.log(
              "Sending clear to display: "
                .concat(e.LEDSerialNumber, " on address: ")
                .concat(e.LEDHubAddress),
            ),
              o({
                method: "post",
                url: process.env.DISPLAY_URL,
                headers: { "Content-Type": "application/json" },
                data: {
                  id: 1,
                  method: "clear",
                  params: {
                    address: e.LEDHubAddress,
                    display: e.LEDSerialNumber,
                  },
                },
              }).catch(function (e) {
                console.error(e);
              }));
          }));
      },
      7954: (e, t, n) => {
        var r = n(3474).getClient;
        ((t.getOffices = function (e, t) {
          r()
            .query(
              'SELECT g.gabinet_id AS "officeId", g.nazwa as "name", opis as "description", wyswietlanie_biletu as "isTicketVisible", json_build_object(\'centerId\', p.podmiot_id, \'name\', p.nazwa, \'shortcut\', p.skrot) as center FROM gabinety g LEFT JOIN "podmioty" p ON p.podmiot_id = g.podmiot_id ORDER BY gabinet_id',
            )
            .then(function (e) {
              t.status(200).send(e.rows);
            })
            .catch(function (e) {
              (t
                .status(500)
                .send({
                  message: "Cannot GET offices from DB",
                  detailed_message: e,
                }),
                console.error(e));
            });
        }),
          (t.getOfficeById = function (e, t) {
            var n = r(),
              o = e.params.officeId;
            n.query(
              'SELECT g.gabinet_id AS "officeId", g.nazwa as "name", opis as "description", wyswietlanie_biletu as "isTicketVisible", json_build_object(\'centerId\', p.podmiot_id, \'name\', p.nazwa, \'shortcut\', p.skrot) as center FROM gabinety g LEFT JOIN "podmioty" p ON p.podmiot_id = g.podmiot_id WHERE gabinet_id = $1',
              [o],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET office from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.createOffice = function (e, t) {
            var n = r(),
              o = e.body.center,
              a = e.body.name,
              i = e.body.description,
              s = e.body.isTicketVisible;
            n.query(
              "INSERT INTO gabinety(gabinet_id, nazwa, podmiot_id, opis, wyswietlanie_biletu) VALUES (DEFAULT, $1, $2, $3, $4)",
              [a, o.centerId, i, s],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot INSERT office into DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.editOffice = function (e, t) {
            var n = r(),
              o = e.body.name,
              a = e.body.center,
              i = e.body.officeId,
              s = e.body.description,
              c = e.body.isTicketVisible;
            n.query(
              "UPDATE gabinety SET nazwa = $1, podmiot_id = $2, opis = $3, wyswietlanie_biletu = $4 WHERE gabinet_id = $5",
              [o, a.centerId, s, c, i],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot UPDATE office in DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.deleteOffice = function (e, t) {
            var n = r(),
              o = e.body.officeId;
            n.query("DELETE FROM gabinety WHERE gabinet_id = $1", [o])
              .then(function () {
                t.status(200).send({ message: "Office deleted successfully" });
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot DELETE office from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }));
      },
      4239: (e, t, n) => {
        function r(e) {
          return (
            (r =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                    return typeof e;
                  }
                : function (e) {
                    return e &&
                      "function" == typeof Symbol &&
                      e.constructor === Symbol &&
                      e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
                  }),
            r(e)
          );
        }
        function o(e, t) {
          var n = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var r = Object.getOwnPropertySymbols(e);
            (t &&
              (r = r.filter(function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable;
              })),
              n.push.apply(n, r));
          }
          return n;
        }
        function a(e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = null != arguments[t] ? arguments[t] : {};
            t % 2
              ? o(Object(n), !0).forEach(function (t) {
                  i(e, t, n[t]);
                })
              : Object.getOwnPropertyDescriptors
                ? Object.defineProperties(
                    e,
                    Object.getOwnPropertyDescriptors(n),
                  )
                : o(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                      e,
                      t,
                      Object.getOwnPropertyDescriptor(n, t),
                    );
                  });
          }
          return e;
        }
        function i(e, t, n) {
          return (
            (t = (function (e) {
              var t = (function (e, t) {
                if ("object" != r(e) || !e) return e;
                var n = e[Symbol.toPrimitive];
                if (void 0 !== n) {
                  var o = n.call(e, t || "default");
                  if ("object" != r(o)) return o;
                  throw new TypeError(
                    "@@toPrimitive must return a primitive value.",
                  );
                }
                return ("string" === t ? String : Number)(e);
              })(e, "string");
              return "symbol" == r(t) ? t : t + "";
            })(t)) in e
              ? Object.defineProperty(e, t, {
                  value: n,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
                })
              : (e[t] = n),
            e
          );
        }
        var s = n(3474).getClient;
        ((t.getSchedules = function (e, t) {
          s()
            .query(
              "SELECT h.harmonogram_id as \"scheduleId\", json_build_object('doctorId', l.lekarz_id, 'name', l.nazwa) as doctor, json_build_object('clinicId', po.poradnia_id, 'name', po.nazwa) as clinic, json_build_object('officeId', g.gabinet_id, 'name', g.nazwa) as office, h.poczatek AS \"start\", h.koniec AS \"end\", h.dzien as \"day\" FROM harmonogramy h LEFT JOIN lekarze l ON h.lekarz_id = l.lekarz_id LEFT JOIN gabinety g ON g.gabinet_id = h.gabinet_id LEFT JOIN poradnie po ON po.poradnia_id = h.poradnia_id ORDER BY h.harmonogram_id",
            )
            .then(function (e) {
              t.status(200).send(e.rows);
            })
            .catch(function (e) {
              (t
                .status(500)
                .send({
                  message: "Cannot GET schedules from DB",
                  detailed_message: e,
                }),
                console.error(e));
            });
        }),
          (t.getScheduleByOffice = function (e, t) {
            var n = s(),
              r = e.params.officeId;
            n.query(
              "SELECT h.harmonogram_id as \"scheduleId\", h.lekarz_id as \"doctorId\", to_char(h.poczatek, 'HH24:MI') AS \"start\",  to_char(h.koniec, 'HH24:MI') AS \"end\", h.dzien as \"day\", l.nazwa AS \"doctorName\" \n    FROM harmonogramy h \n    INNER JOIN lekarze l ON h.lekarz_id = l.lekarz_id\n    WHERE gabinet_id = $1\n    ORDER BY array_position(ARRAY['PONIEDZIAŁEK', 'WTOREK', 'ŚRODA', 'CZWARTEK', 'PIĄTEK', 'SOBOTA', 'NIEDZIELA'], h.dzien), h.poczatek",
              [r],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET schedule from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.getWeeklyScheduleByCenter = function (e, t) {
            var n = s(),
              r = e.body.centerId;
            n.query(
              'SELECT gabinet AS "office", numer_gabinetu AS "officeNum", to_char(poczatek, \'HH24:MI\') AS "start", to_char(koniec, \'HH24:MI\') AS "end", dzien AS "day", numer_dnia AS "dayNum", lekarz AS "doctor", podmiot_id AS "centerId", poradnia AS "clinic" FROM codzienny_grafik WHERE podmiot_id = $1 ORDER BY numer_dnia',
              [r],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET schedule from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.getDailyScheduleByCenter = function (e, t) {
            var n = s(),
              r = e.body.centerId,
              o = e.body.dayNum;
            n.query(
              'SELECT gabinet AS "office", numer_gabinetu AS "officeNum", to_char(poczatek, \'HH24:MI\') AS "start", to_char(koniec, \'HH24:MI\') AS "end", dzien AS "day", numer_dnia AS "dayNum", lekarz AS "doctor", podmiot_id AS "centerId" FROM codzienny_grafik WHERE podmiot_id = $1 AND numer_dnia = $2',
              [r, o],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET schedule from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.getDailyScheduleByCenterAndOffices = function (e, t) {
            var n = s(),
              r = e.body.centerId,
              o = e.body.dayNum,
              a = e.body.offices;
            n.query(
              'SELECT gabinet AS "office", numer_gabinetu AS "officeNum", to_char(poczatek, \'HH24:MI\') AS "start", to_char(koniec, \'HH24:MI\') AS "end", dzien AS "day", numer_dnia AS "dayNum", lekarz AS "doctor", podmiot_id AS "centerId" FROM codzienny_grafik WHERE podmiot_id = $1 AND numer_dnia = $2 AND numer_gabinetu IN ('.concat(
                a,
                ")",
              ),
              [r, o],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET schedule from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.createSchedule = function (e, t) {
            var n = s(),
              r = a({}, e.body.schedule);
            n.query(
              "INSERT INTO harmonogramy VALUES (DEFAULT, $1, $2, $3, $4, $5, $6)",
              [
                r.doctor.doctorId,
                r.office.officeId,
                r.start,
                r.end,
                r.day,
                r.clinic.clinicId,
              ],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot INSERT schedule into DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.editSchedule = function (e, t) {
            var n = s(),
              r = a({}, e.body.schedule);
            n.query(
              "UPDATE harmonogramy SET lekarz_id = $1, poczatek = $2, koniec = $3, dzien = $4, gabinet_id = $5, poradnia_id = $6 WHERE harmonogram_id = $7",
              [
                r.doctor.doctorId,
                r.start,
                r.end,
                r.day,
                r.office.officeId,
                r.clinic.clinicId,
                r.scheduleId,
              ],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot UPDATE schedule in DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.deleteSchedule = function (e, t) {
            var n = s(),
              r = a({}, e.body.schedule);
            (console.log(r.scheduleId),
              n
                .query("DELETE FROM harmonogramy WHERE harmonogram_id = $1", [
                  r.scheduleId,
                ])
                .then(function () {
                  t.status(200).send({
                    message: "Schedule deleted successfully",
                  });
                })
                .catch(function (e) {
                  (t
                    .status(500)
                    .send({
                      message: "Cannot DELETE schedule from DB",
                      detailed_message: e,
                    }),
                    console.error(e));
                }));
          }));
      },
      9723: (e, t, n) => {
        var r = n(3474).getClient;
        ((t.getDeskById = function (e, t, n) {
          var o = r(),
            a = e.params.deskId;
          o.query(
            'SELECT stanowisko_id AS "deskId", nazwa as "name", audio, podmiot_id AS "centerId" FROM stanowiska WHERE stanowisko_id = $1',
            [a],
          )
            .then(function (e) {
              ((t.locals.desk = e.rows[0]), n());
            })
            .catch(function (e) {
              (t
                .status(500)
                .send({
                  message: "Cannot GET.desk from DB",
                  detailed_message: e,
                }),
                console.error(e));
            });
        }),
          (t.getFirstTicketByClass = function (e, t, n) {
            var o = r(),
              a = t.locals.desk.centerId,
              i = t.locals.desk.deskId,
              s = e.params.ticketClassId;
            o.query(
              'SELECT bilet_id as "ticketId", numer AS "number", data_wydruku AS "printDate", data_wywolania AS "callDate", \n    data_obslugi AS "serviceDate", bw.grupa_biletowa_id AS "ticketClassId", podmiot_id AS "centerId", \n    bw.stanowisko_id AS "deskId", grupa_biletowa AS "ticketClass", oznaczenie AS "mark"\n    FROM bilety_wydrukowane bw \n    JOIN stanowiska_grupy_biletowe ggb ON ggb.grupa_biletowa_id = bw.grupa_biletowa_id\n    WHERE podmiot_id = $2 AND ggb.stanowisko_id = $1 AND EXTRACT(DAY FROM data_wydruku) = EXTRACT(DAY FROM now()) \n    AND EXTRACT(MONTH FROM data_wydruku) = EXTRACT(MONTH FROM now()) \n    AND EXTRACT(YEAR FROM data_wydruku) = EXTRACT(YEAR FROM now()) \n    AND data_wywolania IS NULL AND bw.grupa_biletowa_id = $3\n    ORDER BY data_wydruku \n    LIMIT 1',
              [i, a, s],
            )
              .then(function (e) {
                ((t.locals.ticket = e.rows[0]), n());
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET.desk from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.getFirstTicket = function (e, t, n) {
            var o = r(),
              a = t.locals.desk.centerId,
              i = t.locals.desk.deskId;
            o.query(
              'SELECT bilet_id as "ticketId", numer AS "number", data_wydruku AS "printDate", data_wywolania AS "callDate", \n    data_obslugi AS "serviceDate", bw.grupa_biletowa_id AS "ticketClassId", podmiot_id AS "centerId", \n    bw.stanowisko_id AS "deskId", grupa_biletowa AS "ticketClass", oznaczenie AS "mark", \n    FROM bilety_wydrukowane bw \n    JOIN stanowiska_grupy_biletowe ggb ON ggb.grupa_biletowa_id = bw.grupa_biletowa_id\n    WHERE podmiot_id = $2 AND ggb.stanowisko_id = $1 AND EXTRACT(DAY FROM data_wydruku) = EXTRACT(DAY FROM now()) \n    AND EXTRACT(MONTH FROM data_wydruku) = EXTRACT(MONTH FROM now()) \n    AND EXTRACT(YEAR FROM data_wydruku) = EXTRACT(YEAR FROM now()) \n    AND data_wywolania IS NULL \n    ORDER BY data_wydruku \n    LIMIT 1',
              [i, a],
            )
              .then(function (e) {
                ((t.locals.ticket = e.rows[0]), n());
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET.desk from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.getCalledTicket = function (e, t, n) {
            var o = r(),
              a = t.locals.desk.deskId;
            o.query(
              'SELECT bilet_id AS "ticketId", numer as "number", data_wydruku AS "printDate", data_wywolania AS "callDate", data_obslugi AS "serviceDate", grupa_biletowa_id AS "ticketClassId", podmiot_id AS "centerId", stanowisko_id AS "deskId", grupa_biletowa AS "ticketClass", oznaczenie AS "mark" FROM bilety_wydrukowane WHERE stanowisko_id = $1 AND EXTRACT(DAY FROM data_wywolania) = EXTRACT(DAY FROM now()) AND EXTRACT(MONTH FROM data_wywolania) = EXTRACT(MONTH FROM now()) AND EXTRACT(YEAR FROM data_wywolania) = EXTRACT(YEAR FROM now()) AND data_obslugi IS NULL ORDER BY data_wydruku',
              [a],
            )
              .then(function (e) {
                ((t.locals.calledTicket = e.rows[0]), n());
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET called tickets from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.serviceTicket = function (e, t, n) {
            if (t.locals.calledTicket) {
              var o = r(),
                a = t.locals.calledTicket.ticketId;
              o.query(
                "UPDATE bilety SET data_obslugi = now() WHERE bilet_id = $1",
                [a],
              )
                .then(function (e) {
                  n();
                })
                .catch(function (e) {
                  (t
                    .status(500)
                    .send({
                      message: "Cannot UPDATE ticket in DB",
                      detailed_message: e,
                    }),
                    console.error(e));
                });
            } else n();
          }),
          (t.callTicket = function (e, t) {
            if (t.locals.ticket) {
              var n = r(),
                o = t.locals.desk.deskId,
                a = t.locals.ticket.ticketId;
              n.query(
                "UPDATE bilety SET data_wywolania = now(), stanowisko_id = $1 WHERE bilet_id = $2",
                [o, a],
              )
                .then(function (e) {
                  (t.status(200).send(e.rows),
                    io.emit("reloadNewestTickets"),
                    io.emit("reloadCalledTickets"));
                })
                .catch(function (e) {
                  (t
                    .status(500)
                    .send({
                      message: "Cannot UPDATE ticket in DB",
                      detailed_message: e,
                    }),
                    console.error(e));
                });
            } else t.status(400).send();
          }),
          (t.recallTicket = function (e, t) {
            if (t.locals.calledTicket) {
              var n = t.locals.calledTicket.ticketId;
              (t.status(200).send(), io.emit("recallCalledTicket", n));
            } else t.status(400).send();
          }),
          (t.deleteTicket = function (e, t) {
            if (t.locals.calledTicket) {
              var n = r(),
                o = t.locals.calledTicket.ticketId;
              n.query("DELETE FROM bilety WHERE bilet_id = $1", [o])
                .then(function (e) {
                  (t.status(200).send(e.rows), io.emit("reloadCalledTickets"));
                })
                .catch(function (e) {
                  (t
                    .status(500)
                    .send({
                      message: "Cannot DELETE ticket from DB",
                      detailed_message: e,
                    }),
                    console.error(e));
                });
            } else t.status(400).send();
          }),
          (t.break = function (e, t) {
            (t.status(200).send(), io.emit("reloadCalledTickets"));
          }));
      },
      6498: (e, t, n) => {
        function r(e) {
          return (
            (r =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                    return typeof e;
                  }
                : function (e) {
                    return e &&
                      "function" == typeof Symbol &&
                      e.constructor === Symbol &&
                      e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
                  }),
            r(e)
          );
        }
        function o(e, t) {
          var n =
            ("undefined" != typeof Symbol && e[Symbol.iterator]) ||
            e["@@iterator"];
          if (!n) {
            if (
              Array.isArray(e) ||
              (n = (function (e, t) {
                if (e) {
                  if ("string" == typeof e) return a(e, t);
                  var n = {}.toString.call(e).slice(8, -1);
                  return (
                    "Object" === n && e.constructor && (n = e.constructor.name),
                    "Map" === n || "Set" === n
                      ? Array.from(e)
                      : "Arguments" === n ||
                          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                        ? a(e, t)
                        : void 0
                  );
                }
              })(e)) ||
              (t && e && "number" == typeof e.length)
            ) {
              n && (e = n);
              var r = 0,
                o = function () {};
              return {
                s: o,
                n: function () {
                  return r >= e.length
                    ? { done: !0 }
                    : { done: !1, value: e[r++] };
                },
                e: function (e) {
                  throw e;
                },
                f: o,
              };
            }
            throw new TypeError(
              "Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
            );
          }
          var i,
            s = !0,
            c = !1;
          return {
            s: function () {
              n = n.call(e);
            },
            n: function () {
              var e = n.next();
              return ((s = e.done), e);
            },
            e: function (e) {
              ((c = !0), (i = e));
            },
            f: function () {
              try {
                s || null == n.return || n.return();
              } finally {
                if (c) throw i;
              }
            },
          };
        }
        function a(e, t) {
          (null == t || t > e.length) && (t = e.length);
          for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
          return r;
        }
        function i(e, t) {
          var n = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var r = Object.getOwnPropertySymbols(e);
            (t &&
              (r = r.filter(function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable;
              })),
              n.push.apply(n, r));
          }
          return n;
        }
        function s(e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = null != arguments[t] ? arguments[t] : {};
            t % 2
              ? i(Object(n), !0).forEach(function (t) {
                  c(e, t, n[t]);
                })
              : Object.getOwnPropertyDescriptors
                ? Object.defineProperties(
                    e,
                    Object.getOwnPropertyDescriptors(n),
                  )
                : i(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                      e,
                      t,
                      Object.getOwnPropertyDescriptor(n, t),
                    );
                  });
          }
          return e;
        }
        function c(e, t, n) {
          return (
            (t = (function (e) {
              var t = (function (e, t) {
                if ("object" != r(e) || !e) return e;
                var n = e[Symbol.toPrimitive];
                if (void 0 !== n) {
                  var o = n.call(e, t || "default");
                  if ("object" != r(o)) return o;
                  throw new TypeError(
                    "@@toPrimitive must return a primitive value.",
                  );
                }
                return ("string" === t ? String : Number)(e);
              })(e, "string");
              return "symbol" == r(t) ? t : t + "";
            })(t)) in e
              ? Object.defineProperty(e, t, {
                  value: n,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
                })
              : (e[t] = n),
            e
          );
        }
        function u() {
          "use strict";
          u = function () {
            return t;
          };
          var e,
            t = {},
            n = Object.prototype,
            o = n.hasOwnProperty,
            a =
              Object.defineProperty ||
              function (e, t, n) {
                e[t] = n.value;
              },
            i = "function" == typeof Symbol ? Symbol : {},
            s = i.iterator || "@@iterator",
            c = i.asyncIterator || "@@asyncIterator",
            l = i.toStringTag || "@@toStringTag";
          function d(e, t, n) {
            return (
              Object.defineProperty(e, t, {
                value: n,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              }),
              e[t]
            );
          }
          try {
            d({}, "");
          } catch (e) {
            d = function (e, t, n) {
              return (e[t] = n);
            };
          }
          function f(e, t, n, r) {
            var o = t && t.prototype instanceof w ? t : w,
              i = Object.create(o.prototype),
              s = new L(r || []);
            return (a(i, "_invoke", { value: I(e, n, s) }), i);
          }
          function y(e, t, n) {
            try {
              return { type: "normal", arg: e.call(t, n) };
            } catch (e) {
              return { type: "throw", arg: e };
            }
          }
          t.wrap = f;
          var p = "suspendedStart",
            m = "suspendedYield",
            g = "executing",
            h = "completed",
            b = {};
          function w() {}
          function E() {}
          function _() {}
          var k = {};
          d(k, s, function () {
            return this;
          });
          var v = Object.getPrototypeOf,
            T = v && v(v(N([])));
          T && T !== n && o.call(T, s) && (k = T);
          var S = (_.prototype = w.prototype = Object.create(k));
          function O(e) {
            ["next", "throw", "return"].forEach(function (t) {
              d(e, t, function (e) {
                return this._invoke(t, e);
              });
            });
          }
          function A(e, t) {
            function n(a, i, s, c) {
              var u = y(e[a], e, i);
              if ("throw" !== u.type) {
                var l = u.arg,
                  d = l.value;
                return d && "object" == r(d) && o.call(d, "__await")
                  ? t.resolve(d.__await).then(
                      function (e) {
                        n("next", e, s, c);
                      },
                      function (e) {
                        n("throw", e, s, c);
                      },
                    )
                  : t.resolve(d).then(
                      function (e) {
                        ((l.value = e), s(l));
                      },
                      function (e) {
                        return n("throw", e, s, c);
                      },
                    );
              }
              c(u.arg);
            }
            var i;
            a(this, "_invoke", {
              value: function (e, r) {
                function o() {
                  return new t(function (t, o) {
                    n(e, r, t, o);
                  });
                }
                return (i = i ? i.then(o, o) : o());
              },
            });
          }
          function I(t, n, r) {
            var o = p;
            return function (a, i) {
              if (o === g) throw Error("Generator is already running");
              if (o === h) {
                if ("throw" === a) throw i;
                return { value: e, done: !0 };
              }
              for (r.method = a, r.arg = i; ; ) {
                var s = r.delegate;
                if (s) {
                  var c = D(s, r);
                  if (c) {
                    if (c === b) continue;
                    return c;
                  }
                }
                if ("next" === r.method) r.sent = r._sent = r.arg;
                else if ("throw" === r.method) {
                  if (o === p) throw ((o = h), r.arg);
                  r.dispatchException(r.arg);
                } else "return" === r.method && r.abrupt("return", r.arg);
                o = g;
                var u = y(t, n, r);
                if ("normal" === u.type) {
                  if (((o = r.done ? h : m), u.arg === b)) continue;
                  return { value: u.arg, done: r.done };
                }
                "throw" === u.type &&
                  ((o = h), (r.method = "throw"), (r.arg = u.arg));
              }
            };
          }
          function D(t, n) {
            var r = n.method,
              o = t.iterator[r];
            if (o === e)
              return (
                (n.delegate = null),
                ("throw" === r &&
                  t.iterator.return &&
                  ((n.method = "return"),
                  (n.arg = e),
                  D(t, n),
                  "throw" === n.method)) ||
                  ("return" !== r &&
                    ((n.method = "throw"),
                    (n.arg = new TypeError(
                      "The iterator does not provide a '" + r + "' method",
                    )))),
                b
              );
            var a = y(o, t.iterator, n.arg);
            if ("throw" === a.type)
              return (
                (n.method = "throw"),
                (n.arg = a.arg),
                (n.delegate = null),
                b
              );
            var i = a.arg;
            return i
              ? i.done
                ? ((n[t.resultName] = i.value),
                  (n.next = t.nextLoc),
                  "return" !== n.method && ((n.method = "next"), (n.arg = e)),
                  (n.delegate = null),
                  b)
                : i
              : ((n.method = "throw"),
                (n.arg = new TypeError("iterator result is not an object")),
                (n.delegate = null),
                b);
          }
          function C(e) {
            var t = { tryLoc: e[0] };
            (1 in e && (t.catchLoc = e[1]),
              2 in e && ((t.finallyLoc = e[2]), (t.afterLoc = e[3])),
              this.tryEntries.push(t));
          }
          function R(e) {
            var t = e.completion || {};
            ((t.type = "normal"), delete t.arg, (e.completion = t));
          }
          function L(e) {
            ((this.tryEntries = [{ tryLoc: "root" }]),
              e.forEach(C, this),
              this.reset(!0));
          }
          function N(t) {
            if (t || "" === t) {
              var n = t[s];
              if (n) return n.call(t);
              if ("function" == typeof t.next) return t;
              if (!isNaN(t.length)) {
                var a = -1,
                  i = function n() {
                    for (; ++a < t.length; )
                      if (o.call(t, a))
                        return ((n.value = t[a]), (n.done = !1), n);
                    return ((n.value = e), (n.done = !0), n);
                  };
                return (i.next = i);
              }
            }
            throw new TypeError(r(t) + " is not iterable");
          }
          return (
            (E.prototype = _),
            a(S, "constructor", { value: _, configurable: !0 }),
            a(_, "constructor", { value: E, configurable: !0 }),
            (E.displayName = d(_, l, "GeneratorFunction")),
            (t.isGeneratorFunction = function (e) {
              var t = "function" == typeof e && e.constructor;
              return (
                !!t &&
                (t === E || "GeneratorFunction" === (t.displayName || t.name))
              );
            }),
            (t.mark = function (e) {
              return (
                Object.setPrototypeOf
                  ? Object.setPrototypeOf(e, _)
                  : ((e.__proto__ = _), d(e, l, "GeneratorFunction")),
                (e.prototype = Object.create(S)),
                e
              );
            }),
            (t.awrap = function (e) {
              return { __await: e };
            }),
            O(A.prototype),
            d(A.prototype, c, function () {
              return this;
            }),
            (t.AsyncIterator = A),
            (t.async = function (e, n, r, o, a) {
              void 0 === a && (a = Promise);
              var i = new A(f(e, n, r, o), a);
              return t.isGeneratorFunction(n)
                ? i
                : i.next().then(function (e) {
                    return e.done ? e.value : i.next();
                  });
            }),
            O(S),
            d(S, l, "Generator"),
            d(S, s, function () {
              return this;
            }),
            d(S, "toString", function () {
              return "[object Generator]";
            }),
            (t.keys = function (e) {
              var t = Object(e),
                n = [];
              for (var r in t) n.push(r);
              return (
                n.reverse(),
                function e() {
                  for (; n.length; ) {
                    var r = n.pop();
                    if (r in t) return ((e.value = r), (e.done = !1), e);
                  }
                  return ((e.done = !0), e);
                }
              );
            }),
            (t.values = N),
            (L.prototype = {
              constructor: L,
              reset: function (t) {
                if (
                  ((this.prev = 0),
                  (this.next = 0),
                  (this.sent = this._sent = e),
                  (this.done = !1),
                  (this.delegate = null),
                  (this.method = "next"),
                  (this.arg = e),
                  this.tryEntries.forEach(R),
                  !t)
                )
                  for (var n in this)
                    "t" === n.charAt(0) &&
                      o.call(this, n) &&
                      !isNaN(+n.slice(1)) &&
                      (this[n] = e);
              },
              stop: function () {
                this.done = !0;
                var e = this.tryEntries[0].completion;
                if ("throw" === e.type) throw e.arg;
                return this.rval;
              },
              dispatchException: function (t) {
                if (this.done) throw t;
                var n = this;
                function r(r, o) {
                  return (
                    (s.type = "throw"),
                    (s.arg = t),
                    (n.next = r),
                    o && ((n.method = "next"), (n.arg = e)),
                    !!o
                  );
                }
                for (var a = this.tryEntries.length - 1; a >= 0; --a) {
                  var i = this.tryEntries[a],
                    s = i.completion;
                  if ("root" === i.tryLoc) return r("end");
                  if (i.tryLoc <= this.prev) {
                    var c = o.call(i, "catchLoc"),
                      u = o.call(i, "finallyLoc");
                    if (c && u) {
                      if (this.prev < i.catchLoc) return r(i.catchLoc, !0);
                      if (this.prev < i.finallyLoc) return r(i.finallyLoc);
                    } else if (c) {
                      if (this.prev < i.catchLoc) return r(i.catchLoc, !0);
                    } else {
                      if (!u)
                        throw Error("try statement without catch or finally");
                      if (this.prev < i.finallyLoc) return r(i.finallyLoc);
                    }
                  }
                }
              },
              abrupt: function (e, t) {
                for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                  var r = this.tryEntries[n];
                  if (
                    r.tryLoc <= this.prev &&
                    o.call(r, "finallyLoc") &&
                    this.prev < r.finallyLoc
                  ) {
                    var a = r;
                    break;
                  }
                }
                a &&
                  ("break" === e || "continue" === e) &&
                  a.tryLoc <= t &&
                  t <= a.finallyLoc &&
                  (a = null);
                var i = a ? a.completion : {};
                return (
                  (i.type = e),
                  (i.arg = t),
                  a
                    ? ((this.method = "next"), (this.next = a.finallyLoc), b)
                    : this.complete(i)
                );
              },
              complete: function (e, t) {
                if ("throw" === e.type) throw e.arg;
                return (
                  "break" === e.type || "continue" === e.type
                    ? (this.next = e.arg)
                    : "return" === e.type
                      ? ((this.rval = this.arg = e.arg),
                        (this.method = "return"),
                        (this.next = "end"))
                      : "normal" === e.type && t && (this.next = t),
                  b
                );
              },
              finish: function (e) {
                for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                  var n = this.tryEntries[t];
                  if (n.finallyLoc === e)
                    return (this.complete(n.completion, n.afterLoc), R(n), b);
                }
              },
              catch: function (e) {
                for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                  var n = this.tryEntries[t];
                  if (n.tryLoc === e) {
                    var r = n.completion;
                    if ("throw" === r.type) {
                      var o = r.arg;
                      R(n);
                    }
                    return o;
                  }
                }
                throw Error("illegal catch attempt");
              },
              delegateYield: function (t, n, r) {
                return (
                  (this.delegate = {
                    iterator: N(t),
                    resultName: n,
                    nextLoc: r,
                  }),
                  "next" === this.method && (this.arg = e),
                  b
                );
              },
            }),
            t
          );
        }
        function l(e, t, n, r, o, a, i) {
          try {
            var s = e[a](i),
              c = s.value;
          } catch (e) {
            return void n(e);
          }
          s.done ? t(c) : Promise.resolve(c).then(r, o);
        }
        function d(e) {
          return function () {
            var t = this,
              n = arguments;
            return new Promise(function (r, o) {
              var a = e.apply(t, n);
              function i(e) {
                l(a, r, o, i, s, "next", e);
              }
              function s(e) {
                l(a, r, o, i, s, "throw", e);
              }
              i(void 0);
            });
          };
        }
        var f = n(3474).getClient;
        ((t.getTicketCategories = (function () {
          var e = d(
            u().mark(function e(t, n) {
              return u().wrap(function (e) {
                for (;;)
                  switch ((e.prev = e.next)) {
                    case 0:
                      return ((e.next = 2), f());
                    case 2:
                      e.sent
                        .query(
                          "SELECT \n        kb.kategoria_biletowa_id AS \"ticketCategoryId\", \n        kb.nazwa AS name,\n        json_agg(\n          json_build_object(\n            'ticketClassId', gb.grupa_biletowa_id,\n            'name', gb.nazwa,\n            'mark', gb.oznaczenie,\n            'hasPriority', false,\n            'color', gb.kolor,\n            'limit', gb.limit_biletow\n          )\n        ) FILTER (WHERE gb.grupa_biletowa_id IS NOT NULL) as \"ticketClasses\"\n      FROM kategorie_biletowe kb\n      LEFT JOIN kategorie_grupy_biletowe kgb ON kb.kategoria_biletowa_id = kgb.kategoria_biletowa_id\n      LEFT JOIN grupy_biletowe gb ON kgb.grupa_biletowa_id = gb.grupa_biletowa_id\n      GROUP BY kb.kategoria_biletowa_id, kb.nazwa\n      ORDER BY kb.kategoria_biletowa_id",
                        )
                        .then(function (e) {
                          n.status(200).send(e.rows);
                        })
                        .catch(function (e) {
                          (n
                            .status(500)
                            .send({
                              message: "Cannot GET ticket categories from DB",
                              detailed_message: e,
                            }),
                            console.error(e));
                        });
                    case 4:
                    case "end":
                      return e.stop();
                  }
              }, e);
            }),
          );
          return function (t, n) {
            return e.apply(this, arguments);
          };
        })()),
          (t.getTicketCategoryById = (function () {
            var e = d(
              u().mark(function e(t, n) {
                var r, o;
                return u().wrap(function (e) {
                  for (;;)
                    switch ((e.prev = e.next)) {
                      case 0:
                        return ((e.next = 2), f());
                      case 2:
                        ((r = e.sent),
                          (o = t.params.id),
                          r
                            .query(
                              "SELECT \n        kb.kategoria_biletowa_id AS \"ticketCategoryId\", \n        kb.nazwa AS name,\n        json_agg(\n          json_build_object(\n            'ticketClassId', gb.grupa_biletowa_id,\n            'name', gb.nazwa,\n            'mark', gb.oznaczenie,\n            'hasPriority', false,\n            'color', gb.kolor,\n            'limit', gb.limit_biletow\n          )\n        ) FILTER (WHERE gb.grupa_biletowa_id IS NOT NULL) as \"ticketClasses\"\n      FROM kategorie_biletowe kb\n      LEFT JOIN kategorie_grupy_biletowe kgb ON kb.kategoria_biletowa_id = kgb.kategoria_biletowa_id\n      LEFT JOIN grupy_biletowe gb ON kgb.grupa_biletowa_id = gb.grupa_biletowa_id\n      WHERE kb.kategoria_biletowa_id = $1\n      GROUP BY kb.kategoria_biletowa_id, kb.nazwa",
                              [o],
                            )
                            .then(function (e) {
                              n.status(200).send(e.rows);
                            })
                            .catch(function (e) {
                              (n
                                .status(500)
                                .send({
                                  message: "Cannot GET ticket category from DB",
                                  detailed_message: e,
                                }),
                                console.error(e));
                            }));
                      case 5:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            );
            return function (t, n) {
              return e.apply(this, arguments);
            };
          })()),
          (t.createTicketCategory = (function () {
            var e = d(
              u().mark(function e(t, n) {
                var r, a;
                return u().wrap(function (e) {
                  for (;;)
                    switch ((e.prev = e.next)) {
                      case 0:
                        return ((e.next = 2), f());
                      case 2:
                        ((r = e.sent),
                          (a = s({}, t.body)),
                          r
                            .query(
                              'INSERT INTO kategorie_biletowe (nazwa) VALUES ($1) RETURNING kategoria_biletowa_id AS "ticketCategoryId"',
                              [a.name],
                            )
                            .then(function (e) {
                              if (
                                a.ticketClasses &&
                                a.ticketClasses.length > 0
                              ) {
                                var t,
                                  i = o(a.ticketClasses);
                                try {
                                  for (i.s(); !(t = i.n()).done; ) {
                                    var s = t.value;
                                    r.query(
                                      "INSERT INTO kategorie_grupy_biletowe (kategoria_biletowa_id, grupa_biletowa_id) VALUES ($1, $2)",
                                      [
                                        e.rows[0].ticketCategoryId,
                                        s.ticketClassId,
                                      ],
                                    ).catch(function (e) {
                                      (n
                                        .status(500)
                                        .send({
                                          message:
                                            "Cannot Append Ticket Class into DB",
                                          detailed_message: e,
                                        }),
                                        console.error(e));
                                    });
                                  }
                                } catch (e) {
                                  i.e(e);
                                } finally {
                                  i.f();
                                }
                              }
                              n.status(200).send(e.rows);
                            })
                            .catch(function (e) {
                              (n
                                .status(500)
                                .send({
                                  message:
                                    "Cannot INSERT ticket category into DB",
                                  detailed_message: e,
                                }),
                                console.error(e));
                            }));
                      case 5:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            );
            return function (t, n) {
              return e.apply(this, arguments);
            };
          })()),
          (t.editTicketCategory = (function () {
            var e = d(
              u().mark(function e(t, n) {
                var r, a, i, c, l;
                return u().wrap(function (e) {
                  for (;;)
                    switch ((e.prev = e.next)) {
                      case 0:
                        return ((e.next = 2), f());
                      case 2:
                        if (
                          ((r = e.sent),
                          (a = s({}, t.body)),
                          r.query(
                            "DELETE FROM kategorie_grupy_biletowe WHERE kategoria_biletowa_id = $1",
                            [a.ticketCategoryId],
                          ),
                          a.ticketClasses && a.ticketClasses.length > 0)
                        ) {
                          i = o(a.ticketClasses);
                          try {
                            for (i.s(); !(c = i.n()).done; )
                              ((l = c.value),
                                r.query(
                                  "INSERT INTO kategorie_grupy_biletowe (kategoria_biletowa_id, grupa_biletowa_id) VALUES ($1, $2)",
                                  [a.ticketCategoryId, l.ticketClassId],
                                ));
                          } catch (e) {
                            i.e(e);
                          } finally {
                            i.f();
                          }
                        }
                        r.query(
                          "UPDATE kategorie_biletowe SET nazwa = $1 WHERE kategoria_biletowa_id = $2",
                          [a.name, a.ticketCategoryId],
                        )
                          .then(function (e) {
                            n.status(200).send(e.rows);
                          })
                          .catch(function (e) {
                            (n
                              .status(500)
                              .send({
                                message: "Cannot UPDATE ticket category in DB",
                                detailed_message: e,
                              }),
                              console.error(e));
                          });
                      case 7:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            );
            return function (t, n) {
              return e.apply(this, arguments);
            };
          })()),
          (t.deleteTicketCategory = (function () {
            var e = d(
              u().mark(function e(t, n) {
                var r, o;
                return u().wrap(function (e) {
                  for (;;)
                    switch ((e.prev = e.next)) {
                      case 0:
                        return ((e.next = 2), f());
                      case 2:
                        ((r = e.sent),
                          (o = t.params.id),
                          r
                            .query(
                              "DELETE FROM kategorie_grupy_biletowe WHERE kategoria_biletowa_id = $1",
                              [o],
                            )
                            .then(function () {
                              return r.query(
                                "DELETE FROM automaty_kategorie_biletowe WHERE kategoria_biletowa_id = $1",
                                [o],
                              );
                            })
                            .then(function () {
                              r.query(
                                "DELETE FROM kategorie_biletowe WHERE kategoria_biletowa_id = $1",
                                [o],
                              )
                                .then(function () {
                                  n.status(200).send({
                                    message:
                                      "Ticket category deleted successfully",
                                  });
                                })
                                .catch(function (e) {
                                  (n
                                    .status(500)
                                    .send({
                                      message:
                                        "Cannot DELETE ticket category from DB",
                                      detailed_message: e,
                                    }),
                                    console.error(e));
                                });
                            })
                            .catch(function (e) {
                              (n
                                .status(500)
                                .send({
                                  message:
                                    "Cannot DELETE ticket category relations from DB",
                                  detailed_message: e,
                                }),
                                console.error(e));
                            }));
                      case 5:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            );
            return function (t, n) {
              return e.apply(this, arguments);
            };
          })()));
      },
      4692: (e, t, n) => {
        function r(e) {
          return (
            (r =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                    return typeof e;
                  }
                : function (e) {
                    return e &&
                      "function" == typeof Symbol &&
                      e.constructor === Symbol &&
                      e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
                  }),
            r(e)
          );
        }
        function o(e, t) {
          var n = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var r = Object.getOwnPropertySymbols(e);
            (t &&
              (r = r.filter(function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable;
              })),
              n.push.apply(n, r));
          }
          return n;
        }
        function a(e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = null != arguments[t] ? arguments[t] : {};
            t % 2
              ? o(Object(n), !0).forEach(function (t) {
                  i(e, t, n[t]);
                })
              : Object.getOwnPropertyDescriptors
                ? Object.defineProperties(
                    e,
                    Object.getOwnPropertyDescriptors(n),
                  )
                : o(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                      e,
                      t,
                      Object.getOwnPropertyDescriptor(n, t),
                    );
                  });
          }
          return e;
        }
        function i(e, t, n) {
          return (
            (t = (function (e) {
              var t = (function (e, t) {
                if ("object" != r(e) || !e) return e;
                var n = e[Symbol.toPrimitive];
                if (void 0 !== n) {
                  var o = n.call(e, t || "default");
                  if ("object" != r(o)) return o;
                  throw new TypeError(
                    "@@toPrimitive must return a primitive value.",
                  );
                }
                return ("string" === t ? String : Number)(e);
              })(e, "string");
              return "symbol" == r(t) ? t : t + "";
            })(t)) in e
              ? Object.defineProperty(e, t, {
                  value: n,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
                })
              : (e[t] = n),
            e
          );
        }
        var s = n(3474).getClient;
        ((t.getTicketClasses = function (e, t) {
          s()
            .query(
              'SELECT grupa_biletowa_id AS "ticketClassId", nazwa AS "name", oznaczenie AS "mark", priorytet AS "hasPriority", kolor AS "color", limit_biletow AS "limit" FROM grupy_biletowe ORDER BY grupa_biletowa_id',
            )
            .then(function (e) {
              t.status(200).send(e.rows);
            })
            .catch(function (e) {
              (t
                .status(500)
                .send({
                  message: "Cannot GET ticket class from DB",
                  detailed_message: e,
                }),
                console.error(e));
            });
        }),
          (t.getTicketClassesByCenterShortcut = function (e, t) {
            var n = s(),
              r = e.params.shortcut;
            n.query(
              'SELECT grupa_biletowa_id AS "ticketClassId", nazwa AS "name", oznaczenie AS "mark", priorytet AS "hasPriority", kolor AS "color", limit_biletow AS "limit" FROM grupy_biletowe WHERE grupa_biletowa_id IN (SELECT grupa_biletowa_id FROM stanowiska_grupy_biletowe WHERE stanowisko_id IN (SELECT stanowisko_id FROM stanowiska WHERE podmiot_id IN (SELECT podmiot_id FROM podmioty WHERE skrot = $1))) ORDER BY grupa_biletowa_id',
              [r],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET ticket class from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.createTicketClass = function (e, t) {
            var n = s(),
              r = a({}, e.body);
            n.query(
              "INSERT INTO grupy_biletowe(grupa_biletowa_id, nazwa, oznaczenie, kolor, limit_biletow, priorytet) VALUES (DEFAULT, $1, $2, $3, $4, $5)",
              [r.name, r.mark, r.color, r.limit, r.hasPriority],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot INSERT ticket class into DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.editTicketClass = function (e, t) {
            var n = s(),
              r = a({}, e.body);
            n.query(
              "UPDATE grupy_biletowe SET nazwa = $1, oznaczenie = $2, kolor = $3, limit_biletow = $4, priorytet = $5 WHERE grupa_biletowa_id = $6",
              [
                r.name,
                r.mark,
                r.color,
                r.limit,
                r.hasPriority,
                r.ticketClassId,
              ],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot UPDATE ticket class in DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.editTicketClassLimit = function (e, t) {
            var n = s(),
              r = a({}, e.body);
            n.query(
              "UPDATE grupy_biletowe SET limit_biletow = $1 WHERE grupa_biletowa_id = $2",
              [r.limit, r.ticketClassId],
            )
              .then(function (e) {
                (io.emit("refreshViews"), t.status(200).send(e.rows));
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot UPDATE ticket class in DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.deleteTicketClass = function (e, t) {
            var n = s(),
              r = a({}, e.body);
            n.query("DELETE FROM grupy_biletowe WHERE grupa_biletowa_id = $1", [
              r.ticketClassId,
            ])
              .then(function () {
                t.status(200).send({
                  message: "Ticket class deleted successfully",
                });
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot DELETE ticket class from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.getUnpinnedTicketClassesByDeskId = function (e, t) {
            var n = s(),
              r = e.body.deskId;
            n.query(
              'SELECT grupa_biletowa_id AS "ticketClassId", nazwa AS "name", oznaczenie AS "mark", priorytet AS "hasPriority", kolor AS "color", limit_biletow AS "limit" FROM grupy_biletowe WHERE grupa_biletowa_id NOT IN (SELECT grupa_biletowa_id FROM stanowiska_grupy_biletowe WHERE stanowisko_id = $1)',
              [r],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET ticket class from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.getPinnedTicketClassesByDeskId = function (e, t) {
            var n = s(),
              r = e.body.deskId;
            n.query(
              'SELECT grupa_biletowa_id AS "ticketClassId", nazwa AS "name", oznaczenie AS "mark", priorytet AS "hasPriority", kolor AS "color", limit_biletow AS "limit" FROM grupy_biletowe LEFT JOIN stanowiska_grupy_biletowe USING (grupa_biletowa_id) WHERE stanowisko_id = $1',
              [r],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET ticket class from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }));
      },
      9734: (e, t, n) => {
        function r(e) {
          return (
            (r =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                    return typeof e;
                  }
                : function (e) {
                    return e &&
                      "function" == typeof Symbol &&
                      e.constructor === Symbol &&
                      e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
                  }),
            r(e)
          );
        }
        function o(e, t) {
          var n = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var r = Object.getOwnPropertySymbols(e);
            (t &&
              (r = r.filter(function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable;
              })),
              n.push.apply(n, r));
          }
          return n;
        }
        function a(e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = null != arguments[t] ? arguments[t] : {};
            t % 2
              ? o(Object(n), !0).forEach(function (t) {
                  i(e, t, n[t]);
                })
              : Object.getOwnPropertyDescriptors
                ? Object.defineProperties(
                    e,
                    Object.getOwnPropertyDescriptors(n),
                  )
                : o(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                      e,
                      t,
                      Object.getOwnPropertyDescriptor(n, t),
                    );
                  });
          }
          return e;
        }
        function i(e, t, n) {
          return (
            (t = (function (e) {
              var t = (function (e, t) {
                if ("object" != r(e) || !e) return e;
                var n = e[Symbol.toPrimitive];
                if (void 0 !== n) {
                  var o = n.call(e, t || "default");
                  if ("object" != r(o)) return o;
                  throw new TypeError(
                    "@@toPrimitive must return a primitive value.",
                  );
                }
                return ("string" === t ? String : Number)(e);
              })(e, "string");
              return "symbol" == r(t) ? t : t + "";
            })(t)) in e
              ? Object.defineProperty(e, t, {
                  value: n,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
                })
              : (e[t] = n),
            e
          );
        }
        var s = n(3474).getClient,
          c = n(787);
        n(5124).query;
        ((t.getLiveTickets = function (e, t) {
          s()
            .query(
              'SELECT numer AS "number", oznaczenie AS "mark", data_wydruku AS "printDate", data_wywolania AS "callDate", stanowisko AS "desk", podmiot AS "center" FROM bilety_wydrukowane',
            )
            .then(function (e) {
              t.status(200).send(e.rows);
            })
            .catch(function (e) {
              (t
                .status(500)
                .send({
                  message: "Cannot GET live tickets from DB",
                  detailed_message: e,
                }),
                console.error(e));
            });
        }),
          (t.getNewestTicketsByCenter = function (e, t) {
            var n = s(),
              r = e.body.centerId;
            n.query(
              'SELECT numer AS "number", oznaczenie AS "mark", stanowisko AS "desk", podmiot AS "center", data_wywolania AS "callDate" FROM bilety_wydrukowane WHERE podmiot_id = $1 AND data_wywolania IS NULL LIMIT 7',
              [r],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET newest tickets by center from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.getCalledTicketsByCenter = function (e, t) {
            var n = s(),
              r = e.body.centerId;
            n.query(
              'SELECT DISTINCT ON (bw.stanowisko_id)\n    bw.bilet_id AS "ticketId", \n    bw.numer AS "number", \n    bw.oznaczenie AS "mark", \n    bw.stanowisko AS "desk", \n    bw.stanowisko_id AS "deskId", \n    bw.podmiot AS "center", \n    bw.data_wywolania AS "callDate",\n    (\n        SELECT COUNT(*) \n        FROM bilety_wydrukowane bwd\n        WHERE bwd.oznaczenie = bw.oznaczenie \n          AND bwd.nieobecny = false\n          AND bwd.podmiot_id = $1\n\t\t  AND bwd.data_wywolania IS NULL\n    ) AS "inQueue"\nFROM bilety_wezwane bw\nWHERE bw.podmiot_id = $1 \n  AND bw.data_wywolania IS NOT NULL \nORDER BY bw.stanowisko_id, bw.numer DESC;',
              [r],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET called tickets by center from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.getNewestTicketsByCenterAndDesk = function (e, t) {
            var n = s(),
              r = e.body.centerId,
              o = e.body.deskId;
            n.query(
              'SELECT bilet_id as "ticketId", numer AS "number", data_wydruku AS "printDate", data_wywolania AS "callDate", \n      data_obslugi AS "serviceDate", bw.grupa_biletowa_id AS "ticketClassId", podmiot_id AS "centerId", \n      bw.stanowisko_id AS "deskId", grupa_biletowa AS "ticketClass", oznaczenie AS "mark", nieobecny AS "absent", bw.priorytet as "hasPriority"\n      FROM bilety_wydrukowane bw \n      JOIN stanowiska_grupy_biletowe ggb ON ggb.grupa_biletowa_id = bw.grupa_biletowa_id\n      WHERE podmiot_id = $2 AND ggb.stanowisko_id = $1 AND DATE(data_wydruku) = CURRENT_DATE\n      AND data_wywolania IS NULL \n      ORDER BY bw.priorytet DESC, data_wydruku',
              [o, r],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET newest tickets from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.createTicket = function (e, t) {
            var n = s(),
              r = e.body.ticketClassId,
              o = e.body.shortcut,
              a = { inQueue: 0, number: 0 };
            (n
              .query(
                "SELECT COUNT(*) FROM bilety WHERE DATE(data_wydruku) = CURRENT_DATE AND data_wywolania IS NULL AND nieobecny = false AND grupa_biletowa_id = $1",
                [r],
              )
              .then(function (e) {
                a.inQueue = e.rows[0].count;
              }),
              n
                .query("SELECT podmiot_id FROM podmioty WHERE skrot = $1", [o])
                .then(function (e) {
                  var t = parseInt(e.rows[0].podmiot_id, 10);
                  return n
                    .query(
                      "WITH used_numbers AS (\n          SELECT numer::integer FROM bilety \n          WHERE DATE(data_wydruku) = CURRENT_DATE \n          AND podmiot_id = $1\n        ),\n        available_numbers AS (\n          SELECT generate_series(1, 999) AS num\n        )\n        SELECT COALESCE(\n          (SELECT num FROM available_numbers \n           WHERE num NOT IN (SELECT numer FROM used_numbers)\n           ORDER BY num LIMIT 1),\n          1\n        ) AS next_number",
                      [t],
                    )
                    .then(function (e) {
                      var o = e.rows[0].next_number;
                      return n.query(
                        "INSERT INTO bilety(bilet_id, numer, data_wydruku, data_wywolania, data_obslugi, grupa_biletowa_id, podmiot_id, stanowisko_id, nieobecny) \n           VALUES(DEFAULT, $1, now(), NULL, NULL, $2, $3, NULL, DEFAULT) \n           RETURNING numer",
                        [o, r, t],
                      );
                    });
                })
                .then(function (e) {
                  ((a.number = e.rows[0].numer),
                    t.status(200).send(a),
                    io.emit("reloadNewestTickets"),
                    io.emit("reloadCalledTickets"));
                })
                .catch(function (e) {
                  (t
                    .status(500)
                    .send({
                      message: "Cannot INSERT ticket into DB",
                      detailed_message: e,
                    }),
                    console.error(e));
                }));
          }),
          (t.checkTicketClassLimit = function (e, t, n) {
            var r = s(),
              o = e.body.ticketClassId;
            r.query(
              "SELECT COUNT(b.*) AS ticket_amount, gb.limit_biletow as limit FROM bilety b \n      JOIN grupy_biletowe gb USING(grupa_biletowa_id)\n      WHERE grupa_biletowa_id = $1 AND DATE(data_wydruku) = CURRENT_DATE\n      GROUP BY gb.limit_biletow",
              [o],
            )
              .then(function (e) {
                (console.log(e.rows[0]),
                  null != e.rows[0] &&
                  e.rows[0].ticket_amount >= e.rows[0].limit &&
                  null != e.rows[0].limit
                    ? t.status(400).send({ message: "Ticket limit exceeded" })
                    : n());
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot check ticket limit in DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.deleteTicket = function (e, t) {
            var n = s(),
              r = a({}, e.body.ticket),
              o = a({}, e.body.desk);
            n.query("DELETE FROM bilety WHERE bilet_id = $1", [r.ticketId])
              .then(function (e) {
                (t.status(200).send(e.rows),
                  io.emit("reloadCalledTickets"),
                  "" != o.LEDHubAddress &&
                    null != o.LEDHubAddress &&
                    c.sendClearToDisplay(o));
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot DELETE ticket from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.getCalledTicketByDesk = function (e, t) {
            var n = s(),
              r = e.body.deskId;
            n.query(
              'SELECT bilet_id AS "ticketId", numer as "number", data_wydruku AS "printDate", data_wywolania AS "callDate", data_obslugi AS "serviceDate", grupa_biletowa_id AS "ticketClassId", podmiot_id AS "centerId", stanowisko_id AS "deskId", grupa_biletowa AS "ticketClass", oznaczenie AS "mark" FROM bilety_wydrukowane WHERE stanowisko_id = $1 AND EXTRACT(DAY FROM data_wywolania) = EXTRACT(DAY FROM now()) AND EXTRACT(MONTH FROM data_wywolania) = EXTRACT(MONTH FROM now()) AND EXTRACT(YEAR FROM data_wywolania) = EXTRACT(YEAR FROM now()) AND data_obslugi IS NULL ORDER BY data_wydruku',
              [r],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot GET called tickets from DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.callTicket = function (e, t) {
            var n = s(),
              r = a({}, e.body.ticket),
              o = a({}, e.body.desk);
            n.query(
              "UPDATE bilety SET data_wywolania = now(), stanowisko_id = $1 WHERE bilet_id = $2",
              [o.deskId, r.ticketId],
            )
              .then(function (e) {
                (t.status(200).send(e.rows),
                  io.emit("reloadNewestTickets"),
                  io.emit("reloadCalledTickets"),
                  "" != o.LEDHubAddress &&
                    null != o.LEDHubAddress &&
                    (c.sendTicketToDisplay(o, r, !0),
                    setTimeout(function () {
                      c.sendTicketToDisplay(o, r, !1);
                    }, 6e3)));
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot UPDATE ticket in DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.serviceTicket = function (e, t) {
            var n = s(),
              r = a({}, e.body.ticket),
              o = a({}, e.body.desk);
            n.query(
              "UPDATE bilety SET data_obslugi = now() WHERE bilet_id = $1",
              [r.ticketId],
            )
              .then(function (e) {
                (t.status(200).send(e.rows),
                  io.emit("reloadCalledTickets"),
                  "" != o.LEDHubAddress &&
                    null != o.LEDHubAddress &&
                    c.sendClearToDisplay(o));
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot UPDATE ticket in DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.setAbsentTicket = function (e, t) {
            var n = s(),
              r = a({}, e.body.ticket),
              o = a({}, e.body.desk);
            n.query(
              "UPDATE bilety SET nieobecny = TRUE, data_wywolania = null, stanowisko_id = null WHERE bilet_id = $1",
              [r.ticketId],
            )
              .then(function (e) {
                (t.status(200).send(e.rows),
                  io.emit("reloadNewestTickets"),
                  io.emit("reloadCalledTickets"),
                  "" != o.LEDHubAddress &&
                    null != o.LEDHubAddress &&
                    c.sendClearToDisplay(o));
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot UPDATE ticket in DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }),
          (t.recallTicket = function (e, t) {
            var n = a({}, e.body.ticket),
              r = a({}, e.body.desk);
            (io.emit("recallCalledTicket", n.ticketId),
              "" != r.LEDHubAddress &&
                null != r.LEDHubAddress &&
                (c.sendTicketToDisplay(r, n, !0),
                setTimeout(function () {
                  c.sendTicketToDisplay(r, n, !1);
                }, 6e3)));
          }),
          (t.breakTicket = function (e, t) {
            var n = a({}, e.body.desk);
            (io.emit("timeToBreak", n.deskId), t.status(200).send());
          }),
          (t.countDailyTicketsByClass = function (e, t) {
            var n = s(),
              r = e.body.ticketClass;
            n.query(
              "SELECT COUNT(*) AS ticket_count FROM bilety WHERE grupa_biletowa_id = $1 AND DATE(data_wydruku) = CURRENT_DATE",
              [r.ticketClassId],
            )
              .then(function (e) {
                t.status(200).send(e.rows);
              })
              .catch(function (e) {
                (t
                  .status(500)
                  .send({
                    message: "Cannot COUNT tickets by ticket class in DB",
                    detailed_message: e,
                  }),
                  console.error(e));
              });
          }));
      },
      117: (e, t) => {
        t.refreshViews = function (e, t) {
          try {
            (console.log("refreshing..."),
              io.emit("refreshViews"),
              t.status(200).send({ message: "Refreshing all portable views" }));
          } catch (e) {
            (console.log(e),
              t
                .status(500)
                .send({ message: "Refreshing views failed", error: e }));
          }
        };
      },
      3474: (e, t, n) => {
        var r,
          o = n(2449).Client;
        ((t.pgConnect = function () {
          ((r = new o({
            user: process.env.PG_USER,
            host: process.env.PG_HOST,
            database: process.env.PG_NAME,
            password: process.env.PG_PASSWORD,
            port: process.env.PG_PORT,
          })).on("error", function () {
            (console.log("Disconnect from postgres"), r.end());
          }),
            r.connect(function (e) {
              e ? console.error(e) : console.log("Connected to PostgresDB");
            }));
        }),
          (t.pgDisconnect = function () {
            r.end();
          }),
          (t.getClient = function () {
            return r;
          }));
      },
      8176: (e, t, n) => {
        var r = n(829);
        t.generateAccessToken = function (e) {
          return r.sign(e, process.env.TOKEN_SECRET, { expiresIn: 864e5 });
        };
      },
      6853: (e, t, n) => {
        var r = n(8461),
          o = r.diskStorage({
            destination: function (e, t, n) {
              n(null, "uploads/");
            },
            filename: function (e, t, n) {
              n(null, "".concat(Date.now(), "-").concat(t.originalname));
            },
          }),
          a = r({
            storage: o,
            fileFilter: function (e, t, n) {
              var r = t.mimetype.startsWith("image/"),
                o = t.mimetype.startsWith("video/");
              r || o
                ? n(null, !0)
                : n(new Error("Only photos and videos are allowed!"), !1);
            },
          });
        e.exports = a;
      },
      5586: (e, t, n) => {
        var r = n(3474).getClient,
          o = n(9410);
        ((t.resetTicketSequence = function () {
          var e = r();
          o.scheduleJob("0 0 * * *", function () {
            (e
              .query("DELETE FROM bilety WHERE data_wywolania IS NULL")
              .then(function () {
                (console.dir("Removing old tickets: " + new Date()),
                  io.emit("reloadCalledTickets"),
                  io.emit("reloadNewestTickets"));
              })
              .catch(function (e) {
                throw e;
              }),
              e
                .query("ALTER SEQUENCE bilety_numer_seq RESTART WITH 1")
                .then(function () {
                  console.dir("Restarting tickets sequence: " + new Date());
                })
                .catch(function (e) {
                  throw e;
                }));
          });
        }),
          (t.sendWeeklySchedule = function () {
            o.scheduleJob("7 0 * * *", function () {
              (console.dir("Reload daily schedule: " + new Date()),
                io.emit("reloadWeeklySchedule"));
            });
          }));
      },
      3994: (e, t, n) => {
        var r = n(829);
        t.authenticate = function (e, t, n) {
          var o = e.headers.authorization,
            a = o && o.split(" ")[1];
          if (null === a) return t.sendStatus(401);
          r.verify(a, process.env.TOKEN_SECRET, function (r, o) {
            if (r) return t.sendStatus(403);
            ((e.payload = o), n());
          });
        };
      },
      7451: (e, t, n) => {
        var r = n(7252),
          o = n(2314),
          a = n(3994).authenticate,
          i = r.Router(),
          s = n(6853),
          c = n(2072),
          u = n(9155);
        (i.get("/advertising", [o.getAdvertising]),
          i.get("/advertising/active", [o.getActiveAdvertising]),
          i.get("/advertising/center/:shortcut", [
            o.getAdvertisingByCenterShortcut,
          ]),
          i.post("/advertising/create", [
            a,
            s.single("file"),
            u.uploadFile,
            c.createFile,
            o.createAdvertising,
          ]),
          i.post("/advertising/edit", [a, o.updateAdvertising]),
          i.get("/advertising/delete/:id", [
            a,
            o.deleteAdvertising,
            c.deleteFile,
            u.removeFile,
          ]),
          (e.exports = i));
      },
      4469: (e, t, n) => {
        var r = n(7252),
          o = n(3856),
          a = n(3994).authenticate,
          i = r.Router();
        (i.get("/analytics/tickets", [a, o.getTicketData]),
          i.get("/analytics/ticketsCurrentYear", [
            a,
            o.getTicketDataForCurrentYear,
          ]),
          i.get("/analytics/class", [a, o.getTicketClassData]),
          (e.exports = i));
      },
      9594: (e, t, n) => {
        var r = n(7252),
          o = n(3857),
          a = n(3994).authenticate,
          i = r.Router();
        (i.get("/announcements", [o.getAnnouncements]),
          i.get("/announcements/:id", [o.getAnnouncementById]),
          i.get("/announcements/center/:id", [o.getAnnouncementByCenterId]),
          i.post("/announcements/create", [a, o.createAnnouncement]),
          i.post("/announcements/edit", [a, o.editAnnouncement]),
          i.post("/announcements/delete", [a, o.deleteAnnouncement]),
          (e.exports = i));
      },
      9007: (e, t, n) => {
        var r = n(7252),
          o = n(3370),
          a = n(2072),
          i = n(9155),
          s = n(3994).authenticate,
          c = r.Router(),
          u = n(6853);
        (c.get("/articles", o.getArticles),
          c.get("/articles/:articleId", o.getArticleById),
          c.post("/articles/create", [
            s,
            u.single("file"),
            i.uploadFile,
            a.createFile,
            o.createArticle,
          ]),
          c.post("/articles/edit", [
            s,
            u.single("file"),
            i.uploadFile,
            a.editFile,
            o.editArticle,
          ]),
          c.post("/articles/delete", [s, o.deleteArticle]),
          (e.exports = c));
      },
      2911: (e, t, n) => {
        var r = n(7252),
          o = n(6948),
          a = r.Router();
        (a.post("/auth", [o.login]), (e.exports = a));
      },
      46: (e, t, n) => {
        var r = n(7252),
          o = n(9903),
          a = n(3994).authenticate,
          i = r.Router();
        (i.get("/automats", [o.getAutomats]),
          i.get("/automats/:automatId", [o.getAutomatById]),
          i.post("/automats/create", [a, o.createAutomat]),
          i.post("/automats/edit", [a, o.editAutomat]),
          i.delete("/automats/delete/:automatId", [a, o.deleteAutomat]),
          (e.exports = i));
      },
      4620: (e, t, n) => {
        var r = n(7252),
          o = n(4039),
          a = n(3994).authenticate,
          i = r.Router();
        (i.get("/centers", [o.getCenters]),
          i.get("/centers/:centerId", [o.getCenterById]),
          i.get("/centers/shortcut/:shortcut", [o.getCenterByShortcut]),
          i.post("/centers/create", [a, o.createCenter]),
          i.post("/centers/edit", [a, o.editCenter]),
          i.post("/centers/delete", [a, o.deleteCenter]),
          (e.exports = i));
      },
      4405: (e, t, n) => {
        var r = n(7252),
          o = n(8278),
          a = n(3994).authenticate,
          i = r.Router();
        (i.get("/clinics", [o.getClinics]),
          i.get("/clinics/:clinicId", [o.getClinicById]),
          i.post("/clinics/create", [a, o.createClinic]),
          i.post("/clinics/edit", [a, o.editClinic]),
          i.post("/clinics/delete", [a, o.deleteClinic]),
          (e.exports = i));
      },
      1672: (e, t, n) => {
        var r = n(7252),
          o = n(5067),
          a = n(3994).authenticate,
          i = r.Router();
        (i.get("/desks", o.getDesks),
          i.get("/desks/:deskId", o.getDeskById),
          i.post("/desks/create", [a, o.createDesk]),
          i.post("/desks/edit", [a, o.editDesk]),
          i.post("/desks/delete", [a, o.deleteDesk]),
          (e.exports = i));
      },
      6862: (e, t, n) => {
        var r = n(7252),
          o = n(7353),
          a = n(3994).authenticate,
          i = r.Router();
        (i.get("/doctors", [o.getDoctors]),
          i.get("/doctors/:doctorId", [o.getDoctorById]),
          i.post("/doctors/create", [a, o.createDoctor]),
          i.post("/doctors/edit", [a, o.editDoctor]),
          i.post("/doctors/delete", [a, o.deleteDoctor]),
          (e.exports = i));
      },
      3963: (e, t, n) => {
        var r = n(7252).Router(),
          o = n(2072);
        (r.get("/files/:fileId", o.getFileById), (e.exports = r));
      },
      5186: (e, t, n) => {
        var r = n(7252),
          o = n(8434),
          a = n(3994).authenticate,
          i = r.Router();
        (i.get("/info-screens", [o.getInfoScreens]),
          i.get("/info-screens/:id", [o.getInfoScreenById]),
          i.post("/info-screens/create", [a, o.createInfoScreen]),
          i.post("/info-screens/edit", [a, o.editInfoScreen]),
          i.post("/info-screens/delete", [a, o.deleteInfoScreen]),
          (e.exports = i));
      },
      3167: (e, t, n) => {
        var r = n(7252),
          o = n(30),
          a = n(3994).authenticate,
          i = r.Router();
        (i.get("/labels", [o.getLabels]),
          i.get("/labels/:id", [o.getLabelById]),
          i.get("/labels/byCenterId/:centerId", [o.getLabelByCenterId]),
          i.get("/labels/byCenterShortcut/:shortcut", [o.getLabelByShortcut]),
          i.post("/labels/create", [a, o.createLabel]),
          i.post("/labels/edit", [a, o.editLabel]),
          i.post("/labels/delete", [a, o.deleteLabel]),
          (e.exports = i));
      },
      6807: (e, t, n) => {
        var r = n(7252),
          o = n(787),
          a = n(3994).authenticate,
          i = r.Router();
        (i.get("/displays", [o.getDisplays]),
          i.get("/displays/:displayId", [o.getDisplayById]),
          i.get("/displays/byOffice/:office", [o.getDisplayByOffice]),
          i.post("/displays/create", [a, o.createDisplay]),
          i.post("/displays/edit", [a, o.editDisplay]),
          i.post("/displays/delete", [a, o.deleteDisplay]),
          (e.exports = i));
      },
      2141: (e, t, n) => {
        var r = n(7252),
          o = n(7954),
          a = n(3994).authenticate,
          i = r.Router();
        (i.get("/offices", o.getOffices),
          i.get("/offices/:officeId", o.getOfficeById),
          i.post("/offices/create", [a, o.createOffice]),
          i.post("/offices/edit", [a, o.editOffice]),
          i.post("/offices/delete", [a, o.deleteOffice]),
          (e.exports = i));
      },
      2516: (e, t, n) => {
        var r = n(7252),
          o = n(4239),
          a = n(3994).authenticate,
          i = r.Router();
        (i.get("/schedules", [o.getSchedules]),
          i.get("/schedules/office/:officeId", [o.getScheduleByOffice]),
          i.post("/schedules/daily/offices", [
            o.getDailyScheduleByCenterAndOffices,
          ]),
          i.post("/schedules/daily", [o.getDailyScheduleByCenter]),
          i.post("/schedules/weekly", [o.getWeeklyScheduleByCenter]),
          i.post("/schedules/create", [a, o.createSchedule]),
          i.post("/schedules/edit", [a, o.editSchedule]),
          i.post("/schedules/delete", [a, o.deleteSchedule]),
          (e.exports = i));
      },
      2951: (e, t, n) => {
        var r = n(7252),
          o = n(9723),
          a = r.Router();
        (a.get("/stream-deck/call/:deskId", [
          o.getDeskById,
          o.getCalledTicket,
          o.serviceTicket,
          o.getFirstTicket,
          o.callTicket,
        ]),
          a.get("/stream-deck/break/:deskId", [
            o.getDeskById,
            o.getCalledTicket,
            o.serviceTicket,
            o.break,
          ]),
          a.get("/stream-deck/recall/:deskId", [
            o.getDeskById,
            o.getCalledTicket,
            o.recallTicket,
          ]),
          a.get("/stream-deck/delete/:deskId", [
            o.getDeskById,
            o.getCalledTicket,
            o.deleteTicket,
          ]),
          a.get("/stream-deck/call-selected/:deskId/:ticketClassId", [
            o.getDeskById,
            o.getCalledTicket,
            o.serviceTicket,
            o.getFirstTicketByClass,
            o.callTicket,
          ]),
          (e.exports = a));
      },
      3086: (e, t, n) => {
        var r = n(7252),
          o = n(6498),
          a = n(3994).authenticate,
          i = r.Router();
        (i.get("/ticket-categories", [o.getTicketCategories]),
          i.get("/ticket-categories/:id", [o.getTicketCategoryById]),
          i.post("/ticket-categories/create", [a, o.createTicketCategory]),
          i.post("/ticket-categories/edit", [a, o.editTicketCategory]),
          i.delete("/ticket-categories/delete/:id", [
            a,
            o.deleteTicketCategory,
          ]),
          (e.exports = i));
      },
      9520: (e, t, n) => {
        var r = n(7252),
          o = n(4692),
          a = n(3994).authenticate,
          i = r.Router();
        (i.get("/ticket-classes", o.getTicketClasses),
          i.get(
            "/ticket-classes/center/:shortcut",
            o.getTicketClassesByCenterShortcut,
          ),
          i.post("/ticket-classes/create", [a, o.createTicketClass]),
          i.post("/ticket-classes/edit", [a, o.editTicketClass]),
          i.post("/ticket-classes/delete", [a, o.deleteTicketClass]),
          i.post(
            "/ticket-classes/unpinned",
            o.getUnpinnedTicketClassesByDeskId,
          ),
          i.post("/ticket-classes/pinned", o.getPinnedTicketClassesByDeskId),
          i.post("/ticket-classes/limit", [a, o.editTicketClassLimit]),
          (e.exports = i));
      },
      7329: (e, t, n) => {
        var r = n(7252),
          o = n(9734),
          a = r.Router();
        (a.get("/tickets/live", o.getLiveTickets),
          a.post("/tickets/create", o.checkTicketClassLimit, o.createTicket),
          a.post("/tickets/delete", o.deleteTicket),
          a.post("/tickets/call", o.callTicket),
          a.post("/tickets/service", o.serviceTicket),
          a.post("/tickets/break", o.breakTicket),
          a.post("/tickets/recall", o.recallTicket),
          a.post("/tickets/center/newest", o.getNewestTicketsByCenter),
          a.post("/tickets/center/called", o.getCalledTicketsByCenter),
          a.post("/tickets/desk/newest", o.getNewestTicketsByCenterAndDesk),
          a.post("/tickets/desk/called", o.getCalledTicketByDesk),
          a.post("/tickets/absent", o.setAbsentTicket),
          a.post("/tickets/countByClass", o.countDailyTicketsByClass),
          (e.exports = a));
      },
      4532: (e, t, n) => {
        var r = n(7252),
          o = n(117),
          a = n(3994).authenticate,
          i = r.Router();
        (i.get("/utils/refresh", [a, o.refreshViews]), (e.exports = i));
      },
      8938: (e) => {
        "use strict";
        e.exports = require("axios");
      },
      8577: (e) => {
        "use strict";
        e.exports = require("cors");
      },
      818: (e) => {
        "use strict";
        e.exports = require("dotenv");
      },
      7252: (e) => {
        "use strict";
        e.exports = require("express");
      },
      829: (e) => {
        "use strict";
        e.exports = require("jsonwebtoken");
      },
      2096: (e) => {
        "use strict";
        e.exports = require("morgan");
      },
      8461: (e) => {
        "use strict";
        e.exports = require("multer");
      },
      9410: (e) => {
        "use strict";
        e.exports = require("node-schedule");
      },
      2449: (e) => {
        "use strict";
        e.exports = require("pg");
      },
      9288: (e) => {
        "use strict";
        e.exports = require("sharp");
      },
      4437: (e) => {
        "use strict";
        e.exports = require("socket.io");
      },
      3903: (e) => {
        "use strict";
        e.exports = require("uuid");
      },
      5124: (e) => {
        "use strict";
        e.exports = require("winston");
      },
      9896: (e) => {
        "use strict";
        e.exports = require("fs");
      },
      8611: (e) => {
        "use strict";
        e.exports = require("http");
      },
      6928: (e) => {
        "use strict";
        e.exports = require("path");
      },
    },
    t = {};
  function n(r) {
    var o = t[r];
    if (void 0 !== o) return o.exports;
    var a = (t[r] = { exports: {} });
    return (e[r](a, a.exports, n), a.exports);
  }
  var r = n(7252),
    o = r(),
    a = n(8611).createServer(o),
    i = n(4437).Server,
    s = n(818),
    c = n(2096),
    u = n(3474),
    l = u.pgConnect,
    d = u.pgDisconnect,
    f = n(5586).resetTicketSequence,
    y = n(8577),
    p = n(6928),
    m = n(2911),
    g = n(4620),
    h = n(1672),
    b = n(9520),
    w = n(5186),
    E = n(6862),
    _ = n(2141),
    k = n(3167),
    v = n(9594),
    T = n(4532),
    S = n(7329),
    O = n(2951),
    A = n(2516),
    I = n(9007),
    D = n(3963),
    C = n(4469),
    R = n(6807),
    L = n(7451),
    N = n(46),
    j = n(4405),
    P = n(3086);
  (s.config({ path: ".env.".concat("production") }),
    (global.io = new i(a, {
      cors: {
        origin: process.env.CORS_ORIGIN,
        methods: ["GET", "POST"],
        transports: ["websocket", "polling"],
        credentials: !0,
      },
      allowEIO3: !0,
    })),
    a.listen(process.env.PORT, process.env.IP, function () {
      console.log("Server is up!");
    }),
    l(),
    f(),
    c.token("body", function (e) {
      return JSON.stringify(e.body);
    }),
    o.use(c(":method :url :body")),
    o.use(r.json()),
    o.use(y()),
    o.use("/api", m),
    o.use("/api", g),
    o.use("/api", h),
    o.use("/api", b),
    o.use("/api", w),
    o.use("/api", E),
    o.use("/api", _),
    o.use("/api", k),
    o.use("/api", v),
    o.use("/api", T),
    o.use("/api", S),
    o.use("/api", O),
    o.use("/api", A),
    o.use("/api", I),
    o.use("/api", D),
    o.use("/api", C),
    o.use("/api", R),
    o.use("/api", L),
    o.use("/api", N),
    o.use("/api", j),
    o.use("/api", P),
    o.use("/uploads", r.static(p.join(__dirname, "uploads"))),
    o.use(r.static(p.join(__dirname, "public"), { maxAge: "1d" })),
    o.get("/*", function (e, t) {
      t.sendFile(p.join(__dirname, "public", "index.html"));
    }),
    process.on("uncaughtException", function (e) {
      (console.log("Something went wrong: ", e), process.exit(1));
    }),
    process.on("unhandledRejection", function (e, t) {
      (console.log(" Handle a promise rejection: ", t),
        console.log(" The error was: ", e));
    }),
    process.on("SIGINT", function () {
      (console.log("Closing postgres connection"), d(), process.exit());
    }));
})();
