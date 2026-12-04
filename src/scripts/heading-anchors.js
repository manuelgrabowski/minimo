const COPIED_CLASS = 'is-copied'
const COPIED_DURATION = 1500

const copyText = text => {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text)
  }

  return new Promise((resolve, reject) => {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.cssText = 'position:fixed;top:0;opacity:0'
    document.body.appendChild(textarea)
    textarea.select()
    try {
      document.execCommand('copy') ? resolve() : reject()
    } catch (err) {
      reject(err)
    }
    document.body.removeChild(textarea)
  })
}

export const initHeadingAnchors = anchors => {
  anchors.forEach(anchor => {
    let timeout

    anchor.addEventListener('click', event => {
      event.preventDefault()

      const url = anchor.href
      history.replaceState(null, '', anchor.getAttribute('href'))

      copyText(url).then(
        () => {
          anchor.classList.add(COPIED_CLASS)
          clearTimeout(timeout)
          timeout = setTimeout(
            () => anchor.classList.remove(COPIED_CLASS),
            COPIED_DURATION
          )
        },
        () => {
          location.hash = anchor.getAttribute('href')
        }
      )
    })
  })
}
