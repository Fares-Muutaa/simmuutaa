export async function getPreferenceCard(
  domain: string,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "";
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/preference-card`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "x-tenant-id": subdomain,
          identity: sessionId,
          userid: userId,
        },
        next: { revalidate: 0 },
      },
    );
    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch PreferenceCard data");
    }
    return res.json();
  } catch (e: any) {
    console.log("getPreferenceCard :", e.message);
  }
  return null;
}

export async function getSurgery(
  domain: string,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "";
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/preference-card/surgery`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "x-tenant-id": subdomain,
          identity: sessionId,
          userid: userId,
        },
        next: { revalidate: 0 },
      },
    );
    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch Surgery data");
    }

    return res.json();
  } catch (e: any) {
    console.log("getSurgery :", e.message);
  }
  return null;
}

export async function getSurgerySchedule(
  domain: string,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "";
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/preference-card/SurgerySchedule`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "x-tenant-id": subdomain,
          identity: sessionId,
          userid: userId,
        },
        next: { revalidate: 0 },
      },
    );
    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch SurgerySchedule data");
    }

    return res.json();
  } catch (e: any) {
    console.log("getSurgerySchedule :", e.message);
  }
  return null;
}

export async function getPhysicianProtocol(
  domain: string,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "";
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/preference-card/PhysicianProtocol`,
      {
        method: "GET",
        next: { revalidate: 0 },
        headers: {
          "Content-Type": "application/json",
          "x-tenant-id": subdomain,
          identity: sessionId,
          userid: userId,
        },
      },
    );
    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch PhysicianProtocol data");
    }

    return res.json();
  } catch (e: any) {
    console.log("getPhysicianProtocol :", e.message);
  }
  return null;
}

export async function getPhysician(
  domain: string,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "";
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/preference-card/Physician`,
      {
        method: "GET",
        next: { revalidate: 0 },
        headers: {
          "Content-Type": "application/json",
          "x-tenant-id": subdomain,
          identity: sessionId,
          userid: userId,
        },
      },
    );

    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch Physician data");
    }

    return res.json();
  } catch (e: any) {
    console.log("getPhysician :", e.message);
  }
  return null;
}
