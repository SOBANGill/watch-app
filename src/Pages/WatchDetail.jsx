import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const WatchDetail = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const watch = state?.watch;
  const related = state?.related || [];

  const [mainImage, setMainImage] = useState(null);

  useEffect(() => {
    if (watch) {
      setMainImage(watch.images?.[0] || watch.img || watch.image);
    } else {
      navigate(-1);
    }
  }, [watch, navigate]);

  if (!watch) return null;

  const displayName = watch.name || watch.model;
  const displayImage = watch.img || watch.image || mainImage;
  const displayPrice = watch.price?.toLocaleString('en-IN') || '—';

  return (
    <div className="container watchDetaill-container py-5">
      <div className="row g-4">
        {/* Main Image Section with New Badge */}
        <div className="col-md-6 text-center position-relative">
          {watch.isNew && (
            <span className="badge bg-danger position-absolute top-0 end-0 m-2 z-1">
              New
            </span>
          )}
          <img
            src={mainImage}
            alt={displayName}
            className="img-fluid rounded shadow"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "/images/default.jpg";
            }}
            style={{ maxHeight: '450px', objectFit: 'fill' }}
          />
        </div>

        {/* Watch Details */}
        <div className="col-md-6">
          <h2 className="fw-bold">{displayName}</h2>
          <h4 className="text-success mt-1">₹{displayPrice}</h4>
          <p className="text-muted">{watch.description || 'No description available.'}</p>
          <p className="text-muted">
            Designed with precision and built for elegance, this timepiece embodies timeless craftsmanship and innovation.
          </p>

          {watch.features && (
            <div className="mb-3">
              <h6>Key Features:</h6>
              <ul>
                {watch.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

          {watch.specs && (
            <ul className="list-group mb-4">
              {Object.entries(watch.specs).map(([key, value]) => (
                <li key={key} className="list-group-item d-flex justify-content-between">
                  <strong className="text-capitalize">{key}</strong>
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          )}

          <p><strong>Warranty:</strong> 2 Years International Warranty</p>
          <p><strong>Availability:</strong> In Stock</p>
          <p><strong>Delivery:</strong> Within 5–7 business days</p>

          <button className="btn btn-dark px-4 py-2 rounded-pill mt-3">
            Add to Cart
          </button>
        </div>
      </div>

      {/* Thumbnail Images */}
      {watch.images?.length > 0 && (
        <div className="d-flex gap-3 mt-4 justify-content-center">
          {watch.images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`thumb-${idx}`}
              onClick={() => setMainImage(img)}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/images/default-thumb.jpg";
              }}
              className="img-thumbnail"
              style={{
                width: '80px',
                height: '80px',
                cursor: 'pointer',
                border: mainImage === img ? '2px solid #000' : '1px solid #ccc',
              }}
            />
          ))}
        </div>
      )}

      {/* Related Products */}
      {related.length > 0 && (
        <div className="mt-5">
          <h4 className="mb-3 text-center">Related Products</h4>
          <div className="row">
            {related.map((item, idx) => {
              const relatedName = item.name || item.model;
              const relatedImage = item.img || item.image;
              return (
                <div key={idx} className="col-6 col-sm-4 col-md-3 text-center mb-4">
                  <div className="border p-3 rounded shadow-sm h-100 position-relative">
                    {item.isNew && (
                      <span className="badge bg-danger position-absolute top-0 end-0 m-2">
                        New
                      </span>
                    )}
                    <img
                      src={relatedImage}
                      alt={relatedName}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/images/default-thumb.jpg";
                      }}
                      className="img-fluid"
                      style={{ height: '120px', objectFit: 'contain' }}
                    />
                    <p className="mt-2 mb-1 fw-semibold">{relatedName}</p>
                    <p className="text-success small mb-2">
                      ₹{item.price?.toLocaleString('en-IN') || '—'}
                    </p>
                    <Link to="/view" state={{ watch: item, related }}>
                      <button className="btn btn-sm btn-outline-dark">View</button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default WatchDetail;
