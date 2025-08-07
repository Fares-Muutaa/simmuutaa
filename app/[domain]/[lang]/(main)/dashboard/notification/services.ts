export async function getNotificationData() {
  try {
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/notification", {
      cache: "no-store",
    });
    // The return value is *not* serialized
    // You can return Date, Map, Set, etc.

    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch notification data");
    }

    return res.json();
  } catch (e: any) {
    console.log("getnotificationData", e.message);
  }
  return [];
}
