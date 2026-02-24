import React from 'react'

interface ArticleCommentModalProps{
    id: number
}

const ArticleCommentModalView = (props: ArticleCommentModalProps) => {
  return (
    <div className="modal fade" id="articleCommentModal" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex={-1} aria-labelledby="articleCommentModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content">
                <div className="modal-body">
                    <textarea className="form-control"></textarea><br/>
                    <button className='btn btn-success w-100'>Comentar</button>
                    <button className='btn btn-danger w-100 mt-1' data-bs-dismiss="modal" aria-label="Close">Cerrar</button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ArticleCommentModalView
