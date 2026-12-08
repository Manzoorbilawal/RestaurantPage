// Template switch. Set tableBooking to true for restaurants that take reservations.
export const site = {
  tableBooking: false,
  name: "Retro Shawarma",
  email: "info@retro-burger.com",
  phone: "50 15 61 61",
  phoneHref: "tel:+4550156161",
  address: ["Vestergade 33C", "7100 Vejle"],
  cvr: "11223344",
  orderUrl: "https://mymenu.dk/index.html?tenant=retroshawarma",
  mapsUrl:
    "https://www.google.com/maps/place/Retro+Burger/@55.7130824,9.5365814,17z/data=!4m6!3m5!1s0x464c836ce732fb2b:0x15a06cfdca77e4f8!8m2!3d55.7130824!4d9.5365814",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=55.713110,9.536606",
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=9.5328%2C55.7110%2C9.5404%2C55.7152&layer=mapnik&marker=55.713110%2C9.536606",
};

export const bookingLabel = site.tableBooking ? "Bord og arrangementer" : "Arrangementer";
