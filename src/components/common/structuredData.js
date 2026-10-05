// Schema.org Structured Data (JSON-LD) configuration for Good Look Home Decor pages

export const structuredDataConfig = {
  "/": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": {
          "@type": "ImageObject",
          "@id": "https://goodlookhomedecor.com/#business-image",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
          "contentUrl": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "logo": {
          "@type": "ImageObject",
          "@id": "https://goodlookhomedecor.com/#logo",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
          "contentUrl": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "description": "Good Look Home Decor is a uPVC windows and doors manufacturer in Coimbatore offering modern uPVC windows, uPVC doors, curtains, blinds and mosquito net solutions.",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        },
        "knowsAbout": [
          "uPVC Windows",
          "uPVC Doors",
          "Casement uPVC Windows",
          "Sliding uPVC Windows",
          "Fixed uPVC Windows",
          "Ventilator uPVC Windows",
          "Arch uPVC Windows",
          "Casement uPVC Doors",
          "Sliding uPVC Doors",
          "Folding uPVC Doors",
          "Arch uPVC Doors",
          "Curtains",
          "Blinds",
          "Mosquito Nets"
        ]
      },
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://goodlookhomedecor.com/#logo",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
          "contentUrl": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "description": "Good Look Home Decor offers uPVC windows, uPVC doors, curtains, blinds and mosquito net solutions in Coimbatore.",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "WebPage",
        "@id": "https://goodlookhomedecor.com/#webpage",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor | uPVC Windows and Doors in Coimbatore",
        "description": "Explore modern uPVC windows and doors, curtains, blinds and mosquito net solutions from Good Look Home Decor in Coimbatore.",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "primaryImageOfPage": {
          "@type": "ImageObject",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
          "contentUrl": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "inLanguage": "en-IN"
      }
    ]
  },

  // Our Collections - uPVC Profile
  "/our-collections/upvc-profile": {
    "@context": "https://schema.org/",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://goodlookhomedecor.com/#logo",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "CollectionPage",
        "@id": "https://goodlookhomedecor.com/our-collections/upvc-profile#webpage",
        "url": "https://goodlookhomedecor.com/our-collections/upvc-profile",
        "name": "uPVC Profile | Good Look Home Decor",
        "description": "Explore premium uPVC profiles from Good Look Home Decor in Coimbatore for modern windows and doors.",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN",
        "breadcrumb": {
          "@id": "https://goodlookhomedecor.com/our-collections/upvc-profile#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://goodlookhomedecor.com/our-collections/upvc-profile#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://goodlookhomedecor.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Our Collections",
            "item": "https://goodlookhomedecor.com/our-collections"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "uPVC Profile",
            "item": "https://goodlookhomedecor.com/our-collections/upvc-profile"
          }
        ]
      }
    ]
  },

  // Casement Doors
  "/our-collections/upvc-doors/casement-doors": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "WebPage",
        "@id": "https://goodlookhomedecor.com/our-collections/upvc-doors/casement-doors#webpage",
        "url": "https://goodlookhomedecor.com/our-collections/upvc-doors/casement-doors",
        "name": "Casement uPVC Doors | Good Look Home Decor",
        "description": "Explore casement uPVC doors from Good Look Home Decor in Coimbatore, designed to provide modern style, durability and practical functionality.",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      }
    ]
  },

  // Sliding Doors
  "/our-collections/upvc-doors/sliding-doors": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "WebPage",
        "@id": "https://goodlookhomedecor.com/our-collections/upvc-doors/sliding-doors#webpage",
        "url": "https://goodlookhomedecor.com/our-collections/upvc-doors/sliding-doors",
        "name": "Sliding uPVC Doors | Good Look Home Decor",
        "description": "Explore sliding uPVC doors from Good Look Home Decor in Coimbatore, offering modern style, durability and practical functionality for residential and commercial spaces.",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      }
    ]
  },

  // Folding Doors
  "/our-collections/upvc-doors/folding-doors": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "WebPage",
        "@id": "https://goodlookhomedecor.com/our-collections/upvc-doors/folding-doors#webpage",
        "url": "https://goodlookhomedecor.com/our-collections/upvc-doors/folding-doors",
        "name": "Folding uPVC Doors | Good Look Home Decor",
        "description": "Explore folding uPVC doors from Good Look Home Decor in Coimbatore, offering a modern and practical door solution for residential and commercial spaces.",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      }
    ]
  },

  // Arch Doors
  "/our-collections/upvc-doors/arch-doors": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "WebPage",
        "@id": "https://goodlookhomedecor.com/our-collections/upvc-doors/arch-doors#webpage",
        "url": "https://goodlookhomedecor.com/our-collections/upvc-doors/arch-doors",
        "name": "Arch uPVC Doors | Good Look Home Decor",
        "description": "Explore arch uPVC doors from Good Look Home Decor in Coimbatore, offering a distinctive design with durability and practical functionality for residential and commercial spaces.",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      }
    ]
  },

  // Casement Windows
  "/our-collections/upvc-windows/casement-windows": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "WebPage",
        "@id": "https://goodlookhomedecor.com/our-collections/upvc-windows/casement-windows#webpage",
        "url": "https://goodlookhomedecor.com/our-collections/upvc-windows/casement-windows",
        "name": "Casement uPVC Windows | Good Look Home Decor",
        "description": "Explore casement uPVC windows from Good Look Home Decor in Coimbatore, offering modern design, durability, ventilation and practical functionality for residential and commercial spaces.",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      }
    ]
  },

  // Sliding Windows
  "/our-collections/upvc-windows/sliding-windows": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "WebPage",
        "@id": "https://goodlookhomedecor.com/our-collections/upvc-windows/sliding-windows#webpage",
        "url": "https://goodlookhomedecor.com/our-collections/upvc-windows/sliding-windows",
        "name": "Sliding uPVC Windows | Good Look Home Decor",
        "description": "Explore sliding uPVC windows from Good Look Home Decor in Coimbatore, offering modern design, smooth operation, durability and practical functionality for residential and commercial spaces.",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      }
    ]
  },

  // Fixed Windows
  "/our-collections/upvc-windows/fixed-windows": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://goodlookhomedecor.com/#logo",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
          "contentUrl": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "WebPage",
        "@id": "https://goodlookhomedecor.com/our-collections/upvc-windows/fixed-windows#webpage",
        "url": "https://goodlookhomedecor.com/our-collections/upvc-windows/fixed-windows",
        "name": "Fixed uPVC Windows | Good Look Home Decor",
        "description": "Explore fixed uPVC windows from Good Look Home Decor in Coimbatore, offering modern design, durability, natural light and practical functionality for residential and commercial spaces.",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      }
    ]
  },

  // Ventilator Windows
  "/our-collections/upvc-windows/ventilator-windows": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://goodlookhomedecor.com/#logo",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
          "contentUrl": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "WebPage",
        "@id": "https://goodlookhomedecor.com/our-collections/upvc-windows/ventilator-windows#webpage",
        "url": "https://goodlookhomedecor.com/our-collections/upvc-windows/ventilator-windows",
        "name": "Ventilator uPVC Windows | Good Look Home Decor",
        "description": "Explore ventilator uPVC windows from Good Look Home Decor in Coimbatore, offering efficient ventilation, modern design, durability and practical functionality for residential and commercial spaces.",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      }
    ]
  },

  // Arch Windows
  "/our-collections/upvc-windows/arch-windows": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://goodlookhomedecor.com/#logo",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
          "contentUrl": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "WebPage",
        "@id": "https://goodlookhomedecor.com/our-collections/upvc-windows/arch-windows#webpage",
        "url": "https://goodlookhomedecor.com/our-collections/upvc-windows/arch-windows",
        "name": "Arch uPVC Windows | Good Look Home Decor",
        "description": "Explore arch uPVC windows from Good Look Home Decor in Coimbatore, offering distinctive design, durability, natural light and practical functionality for residential and commercial spaces.",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      }
    ]
  },

  // Mosquito Net For Doors
  "/insect-screen/mosquito-net-for-doors": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://goodlookhomedecor.com/#logo",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
          "contentUrl": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "WebPage",
        "@id": "https://goodlookhomedecor.com/insect-screen/mosquito-net-for-doors#webpage",
        "url": "https://goodlookhomedecor.com/insect-screen/mosquito-net-for-doors",
        "name": "Mosquito Net for Doors | Good Look Home Decor",
        "description": "Explore mosquito net solutions for doors from Good Look Home Decor in Coimbatore, designed to provide effective insect protection, ventilation and convenient everyday use for residential and commercial spaces.",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      }
    ]
  },

  // Foldable Security Mesh Doors
  "/insect-screen/mosquito-net-for-doors/foldable-security-mesh-doors": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://goodlookhomedecor.com/#logo",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
          "contentUrl": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "WebPage",
        "@id": "https://goodlookhomedecor.com/insect-screen/mosquito-net-for-doors/foldable-security-mesh-doors#webpage",
        "url": "https://goodlookhomedecor.com/insect-screen/mosquito-net-for-doors/foldable-security-mesh-doors",
        "name": "Foldable Security Mesh Doors | Good Look Home Decor",
        "description": "Explore foldable security mesh doors from Good Look Home Decor in Coimbatore, offering convenient operation, effective insect protection, ventilation and practical functionality for residential and commercial spaces.",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      }
    ]
  },

  // Hinged Frame Mosquito Doors
  "/insect-screen/mosquito-net-for-doors/hinged-frame-mosquito-doors": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://goodlookhomedecor.com/#logo",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
          "contentUrl": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "WebPage",
        "@id": "https://goodlookhomedecor.com/insect-screen/mosquito-net-for-doors/hinged-frame-mosquito-doors#webpage",
        "url": "https://goodlookhomedecor.com/insect-screen/mosquito-net-for-doors/hinged-frame-mosquito-doors",
        "name": "Hinged Frame Mosquito Doors | Good Look Home Decor",
        "description": "Explore hinged frame mosquito doors from Good Look Home Decor in Coimbatore, offering effective insect protection, ventilation, easy operation and practical functionality for residential and commercial spaces.",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      }
    ]
  },

  // Pleated Mosquito Net Doors
  "/insect-screen/mosquito-net-for-doors/pleated-mosquito-net-doors": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://goodlookhomedecor.com/#logo",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
          "contentUrl": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "WebPage",
        "@id": "https://goodlookhomedecor.com/insect-screen/mosquito-net-for-doors/pleated-mosquito-net-doors#webpage",
        "url": "https://goodlookhomedecor.com/insect-screen/mosquito-net-for-doors/pleated-mosquito-net-doors",
        "name": "Pleated Mosquito Net Doors | Good Look Home Decor",
        "description": "Explore pleated mosquito net doors from Good Look Home Decor in Coimbatore, offering effective insect protection, convenient operation, ventilation and a practical solution for residential and commercial spaces.",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      }
    ]
  },

  // Sliding Mosquito Net Doors
  "/insect-screen/mosquito-net-for-doors/sliding-mosquito-net-doors": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://goodlookhomedecor.com/#logo",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
          "contentUrl": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "WebPage",
        "@id": "https://goodlookhomedecor.com/insect-screen/mosquito-net-for-doors/sliding-mosquito-net-doors#webpage",
        "url": "https://goodlookhomedecor.com/insect-screen/mosquito-net-for-doors/sliding-mosquito-net-doors",
        "name": "Sliding Mosquito Net Doors | Good Look Home Decor",
        "description": "Explore sliding mosquito net doors from Good Look Home Decor in Coimbatore, offering effective insect protection, smooth operation, ventilation and practical functionality for residential and commercial spaces.",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      }
    ]
  },

  // Mosquito Net For Windows
  "/insect-screen/mosquito-net-for-window": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://goodlookhomedecor.com/#logo",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
          "contentUrl": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "WebPage",
        "@id": "https://goodlookhomedecor.com/insect-screen/mosquito-net-for-window#webpage",
        "url": "https://goodlookhomedecor.com/insect-screen/mosquito-net-for-window",
        "name": "Mosquito Net for Windows | Good Look Home Decor",
        "description": "Explore mosquito net solutions for windows from Good Look Home Decor in Coimbatore, designed to provide effective insect protection, ventilation and convenient everyday use for residential and commercial spaces.",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      }
    ]
  },

  // Foldable Security Mesh Window
  "/insect-screen/mosquito-net-for-window/foldable-security-mesh-window": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://goodlookhomedecor.com/#logo",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
          "contentUrl": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "WebPage",
        "@id": "https://goodlookhomedecor.com/insect-screen/mosquito-net-for-window/foldable-security-mesh-window#webpage",
        "url": "https://goodlookhomedecor.com/insect-screen/mosquito-net-for-window/foldable-security-mesh-window",
        "name": "Foldable Security Mesh Window | Good Look Home Decor",
        "description": "Explore foldable security mesh windows from Good Look Home Decor in Coimbatore, offering effective insect protection, ventilation, convenient operation and practical functionality for residential and commercial spaces.",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      }
    ]
  },

  // Hinged Frame Mosquito Window
  "/insect-screen/mosquito-net-for-window/hinged-frame-mosquito-window": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://goodlookhomedecor.com/#logo",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
          "contentUrl": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "WebPage",
        "@id": "https://goodlookhomedecor.com/insect-screen/mosquito-net-for-window/hinged-frame-mosquito-window#webpage",
        "url": "https://goodlookhomedecor.com/insect-screen/mosquito-net-for-window/hinged-frame-mosquito-window",
        "name": "Hinged Frame Mosquito Window | Good Look Home Decor",
        "description": "Explore hinged frame mosquito windows from Good Look Home Decor in Coimbatore, offering effective insect protection, ventilation, easy operation and practical functionality for residential and commercial spaces.",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      }
    ]
  },

  // Pleated Mosquito Net Window
  "/insect-screen/mosquito-net-for-window/pleated-mosquito-net-window": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://goodlookhomedecor.com/#logo",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
          "contentUrl": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "WebPage",
        "@id": "https://goodlookhomedecor.com/insect-screen/mosquito-net-for-window/pleated-mosquito-net-window#webpage",
        "url": "https://goodlookhomedecor.com/insect-screen/mosquito-net-for-window/pleated-mosquito-net-window",
        "name": "Pleated Mosquito Net Window | Good Look Home Decor",
        "description": "Explore pleated mosquito net windows from Good Look Home Decor in Coimbatore, offering effective insect protection, convenient operation, ventilation and practical functionality for residential and commercial spaces.",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      }
    ]
  },

  // Sliding Mosquito Net Window
  "/insect-screen/mosquito-net-for-window/sliding-mosquito-net-window": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://goodlookhomedecor.com/#logo",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
          "contentUrl": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://goodlookhomedecor.com/#localbusiness",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641012",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "City",
          "name": "Coimbatore"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      },
      {
        "@type": "WebPage",
        "@id": "https://goodlookhomedecor.com/insect-screen/mosquito-net-for-window/sliding-mosquito-net-window#webpage",
        "url": "https://goodlookhomedecor.com/insect-screen/mosquito-net-for-window/sliding-mosquito-net-window",
        "name": "Sliding Mosquito Net Window | Good Look Home Decor",
        "description": "Explore sliding mosquito net windows from Good Look Home Decor in Coimbatore, offering effective insect protection, smooth operation, ventilation and practical functionality for residential and commercial spaces.",
        "image": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#localbusiness"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "inLanguage": "en-IN"
      }
    ]
  },

  // Curtains
  "/curtains-blinds/curtains": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "logo": {
          "@type": "ImageObject",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "image": {
          "@type": "ImageObject",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "postalCode": "641012",
          "addressRegion": "Tamil Nadu",
          "addressCountry": {
            "@type": "Country",
            "name": "IN"
          }
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        }
      },
      {
        "@type": "CollectionPage",
        "@id": "https://goodlookhomedecor.com/curtains-blinds/curtains#webpage",
        "url": "https://goodlookhomedecor.com/curtains-blinds/curtains",
        "name": "Curtains | Good Look Home Decor",
        "description": "Explore stylish and functional curtains from Good Look Home Decor for enhancing privacy, controlling natural light and improving interior aesthetics.",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@type": "Thing",
          "name": "Curtains"
        },
        "breadcrumb": {
          "@id": "https://goodlookhomedecor.com/curtains-blinds/curtains#breadcrumb"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://goodlookhomedecor.com/curtains-blinds/curtains#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://goodlookhomedecor.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Curtains & Blinds",
            "item": "https://goodlookhomedecor.com/curtains-blinds"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Curtains",
            "item": "https://goodlookhomedecor.com/curtains-blinds/curtains"
          }
        ]
      }
    ]
  },

  // Blinds
  "/curtains-blinds/blinds": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "logo": {
          "@type": "ImageObject",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "image": {
          "@type": "ImageObject",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "postalCode": "641012",
          "addressRegion": "Tamil Nadu",
          "addressCountry": {
            "@type": "Country",
            "name": "IN"
          }
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        }
      },
      {
        "@type": "CollectionPage",
        "@id": "https://goodlookhomedecor.com/curtains-blinds/blinds#webpage",
        "url": "https://goodlookhomedecor.com/curtains-blinds/blinds",
        "name": "Blinds | Good Look Home Decor",
        "description": "Explore stylish and functional blinds from Good Look Home Decor for controlling natural light, enhancing privacy and adding a modern look to interiors.",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@type": "Thing",
          "name": "Blinds"
        },
        "breadcrumb": {
          "@id": "https://goodlookhomedecor.com/curtains-blinds/blinds#breadcrumb"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://goodlookhomedecor.com/curtains-blinds/blinds#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://goodlookhomedecor.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Curtains & Blinds",
            "item": "https://goodlookhomedecor.com/curtains-blinds"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Blinds",
            "item": "https://goodlookhomedecor.com/curtains-blinds/blinds"
          }
        ]
      }
    ]
  },

  // Our Story
  "/our-story": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "logo": {
          "@type": "ImageObject",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "image": {
          "@type": "ImageObject",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "postalCode": "641012",
          "addressRegion": "Tamil Nadu",
          "addressCountry": {
            "@type": "Country",
            "name": "IN"
          }
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        }
      },
      {
        "@type": "AboutPage",
        "@id": "https://goodlookhomedecor.com/our-story#webpage",
        "url": "https://goodlookhomedecor.com/our-story",
        "name": "Our Story | Good Look Home Decor",
        "description": "Learn about Good Look Home Decor, our journey, expertise and commitment to providing quality home decor solutions for homes and interiors.",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "breadcrumb": {
          "@id": "https://goodlookhomedecor.com/our-story#breadcrumb"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://goodlookhomedecor.com/our-story#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://goodlookhomedecor.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Our Story",
            "item": "https://goodlookhomedecor.com/our-story"
          }
        ]
      }
    ]
  },

  // Contact Us
  "/contact-us": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://goodlookhomedecor.com/#organization",
        "name": "Good Look Home Decor",
        "url": "https://goodlookhomedecor.com/",
        "logo": {
          "@type": "ImageObject",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "image": {
          "@type": "ImageObject",
          "url": "https://goodlookhomedecor.com/static/navlogo-Do5lOiGi.webp"
        },
        "telephone": "+91 94434 09613",
        "email": "goodlookhdcbe@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "460,Dr Radhakrishna St, Hudco Colony Tatabad",
          "addressLocality": "Coimbatore",
          "postalCode": "641012",
          "addressRegion": "Tamil Nadu",
          "addressCountry": {
            "@type": "Country",
            "name": "IN"
          }
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://goodlookhomedecor.com/#website",
        "url": "https://goodlookhomedecor.com/",
        "name": "Good Look Home Decor",
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        }
      },
      {
        "@type": "ContactPage",
        "@id": "https://goodlookhomedecor.com/contact-us#webpage",
        "url": "https://goodlookhomedecor.com/contact-us",
        "name": "Contact Us | Good Look Home Decor",
        "description": "Contact Good Look Home Decor in Coimbatore for home decor solutions, curtains, blinds, mosquito nets, uPVC windows and doors, and related interior products.",
        "isPartOf": {
          "@id": "https://goodlookhomedecor.com/#website"
        },
        "about": {
          "@id": "https://goodlookhomedecor.com/#organization"
        },
        "breadcrumb": {
          "@id": "https://goodlookhomedecor.com/contact-us#breadcrumb"
        },
        "publisher": {
          "@id": "https://goodlookhomedecor.com/#organization"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://goodlookhomedecor.com/contact-us#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://goodlookhomedecor.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Contact Us",
            "item": "https://goodlookhomedecor.com/contact-us"
          }
        ]
      }
    ]
  }
};
