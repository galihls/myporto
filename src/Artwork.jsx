import React from 'react'
// Each illustration gets a small inset so adjacent panels never show at the edges.
export default function Artwork({ type }) {
  return (
    <span aria-hidden="true" className={'art ' + type}>
      <span />
    </span>
  )
}
