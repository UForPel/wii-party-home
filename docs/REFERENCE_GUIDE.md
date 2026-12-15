## v0.61 participant announcement semantics
- Component: src/ui/ParticipantFirstPersonScene.tsx. The visual footer is the only role=status region in the ready scene and uses aria-live=polite plus aria-atomic=true.
- Test: src/ui/ParticipantFirstPersonScene.test.tsx checks one status region and the attributes after a newly accepted host roll.
- Existing reconnect baseline and identity-scoped feedback remain unchanged. Reduced Motion CSS still suppresses the ball animation while visible text remains.
- Device compatibility is unverified.
