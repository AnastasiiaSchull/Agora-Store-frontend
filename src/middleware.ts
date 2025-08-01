import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers'
import api from "@/utils/axios";


const checkUserRole = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const jwt = cookieStore.get('jwt')?.value ?? "";
    const response = await api.get('/api/account/get-user-role', {
      withCredentials: true,
      headers: {
        "Content-Type": "application/json",
        "JWT": `${jwt}`
      },


    });
    
    // if (response.status !== 200 ) {
      if (response.status === 401) {
        return 'redirect-to-login';
      }

    //   return 'access-denied';
    // }
    console.log("R", response.data.role);
    const data = await response.data;
    return data.role;

  } catch (error) {
    console.error("Error fetching user role:", error);
    return 'error';
  }
};


export default async function middleware(req: NextRequest) {
  // const pathname = req.nextUrl.pathname;
  // const locale = pathname.split("/")[1];
  // const supportedLocales = ["en", "de", "fr", "uk"];
  // const currentLocale = supportedLocales.includes(locale) ? locale : "en";
  //
  // const path = req.nextUrl.pathname;//current link path
  // let isPrivateLink: boolean = false;
  //
  // const privateLinks = [ //the list of private links for every role
  //   { role: "Seller", link: `/${currentLocale}/seller-profile/:path*` },
  //   { role: "Customer", link: `/${currentLocale}/account/:path*` },
  //   { role: "Customer", link: `/${currentLocale}/checkout/:path*` },
  //   { role: "Seller", link: `/${currentLocale}/checkout/:path*` },
  //   { role: "Admin", link: `/${currentLocale}/admin-profile/:path*` }
  // ];
  //
  // for (const item of privateLinks) { // here i sort through every items in list
  //   const baseLink = item.link.replace(":path*", "").replace(/\/$/, "");
  //   if (path === baseLink || path.startsWith(baseLink + "/")) { //if current path and some link coincided, i begin checking others field
  //     isPrivateLink = true;
  //     const result = await checkUserRole(req); //here i make request to the back-end side
  //     const role = result;
  //     if (result === 'redirect-to-login') {
  //
  //       return NextResponse.redirect(new URL(`/${currentLocale}/login`, req.url));
  //     }
  //
  //     if(role == item.role){ //if the role (which i got from backend) coincided with the role from item
  //
        return createMiddleware(routing)(req); // i allow user go to the page 
        
  //     }
  //   }
  //
  // };
  //
  // if(isPrivateLink){
  //   return NextResponse.redirect(new URL(`/${currentLocale}/403`, req.url));
  // }
  // else{
  //   return createMiddleware(routing)(req);
  // }

  

}


export const config = {
  matcher: ['/', '/(de|en|fr|uk)/:path*']
};
