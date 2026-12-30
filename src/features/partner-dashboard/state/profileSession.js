export function sameOwner(user, candidate) {
  return Boolean(user?.uid && user.provider && user.uid === candidate?.uid && user.provider === candidate.provider);
}

// Each sign-in gets a distinct lifetime, including when the same person signs
// back in. An earlier save cannot overwrite a later one within that lifetime.
export function createProfileSession(user, readSession) {
  let active = true;
  let latest = 0;
  const owns = profile => active && sameOwner(user, profile) && sameOwner(user, readSession());
  return {
    user,
    end() { active = false; },
    begin(profile) {
      if (!owns(profile)) return null;
      const version = ++latest;
      return candidate => version === latest && owns(candidate);
    },
  };
}
