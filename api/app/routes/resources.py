"""
Resources & Testimonials Blueprint.
Provides dynamic REST endpoints for articles, case studies, blogs, and testimonials.
"""
from flask import Blueprint, request
from app.repositories.resource_repository import ResourceRepository
from app.utils.response import success_response
from app.utils.audit import record_audit_log
from app.utils.cache import cache_get, cache_set, cache_invalidate_prefix
from app.errors.exceptions import NotFoundError

resources_bp = Blueprint("resources", __name__)
resource_repo = ResourceRepository()
_PUBLIC_CACHE_HEADER = "public, max-age=30, stale-while-revalidate=120"


@resources_bp.route("", methods=["GET"])
def get_resources():
    """
    GET /api/v1/resources?category=Articles
    Returns list of resources, optionally filtered by category.
    """
    category = request.args.get("category")
    cache_key = f"resources:list:{category or 'all'}"
    if request.args.get("fresh") != "1":
        cached = cache_get(cache_key)
        if cached is not None:
            return success_response(data=cached, message="Resources retrieved successfully", cache_control=_PUBLIC_CACHE_HEADER)

    resources = resource_repo.find_all_resources(category=category)
    if resources:
        cache_set(cache_key, resources, ttl_seconds=120.0)
    return success_response(data=resources, message="Resources retrieved successfully", cache_control=_PUBLIC_CACHE_HEADER)


@resources_bp.route("/testimonials", methods=["GET"])
def get_testimonials():
    """
    GET /api/v1/resources/testimonials
    Returns list of active client testimonials.
    """
    if request.args.get("fresh") != "1":
        cached = cache_get("resources:testimonials")
        if cached is not None:
            return success_response(data=cached, message="Testimonials retrieved successfully", cache_control=_PUBLIC_CACHE_HEADER)

    testimonials = resource_repo.find_all_testimonials()
    if testimonials:
        cache_set("resources:testimonials", testimonials, ttl_seconds=120.0)
    return success_response(data=testimonials, message="Testimonials retrieved successfully", cache_control=_PUBLIC_CACHE_HEADER)


@resources_bp.route("/<identifier>", methods=["GET"])
def get_resource_by_id(identifier: str):
    """
    GET /api/v1/resources/<identifier>
    Returns details of a specific resource article by slug or id.
    """
    cache_key = f"resources:item:{identifier}"
    if request.args.get("fresh") != "1":
        cached = cache_get(cache_key)
        if cached is not None:
            return success_response(data=cached, message="Resource retrieved successfully", cache_control=_PUBLIC_CACHE_HEADER)

    resource = resource_repo.find_resource_by_slug_or_id(identifier)
    if not resource:
        raise NotFoundError(message=f"Resource '{identifier}' not found")
    cache_set(cache_key, resource, ttl_seconds=120.0)
    return success_response(data=resource, message="Resource retrieved successfully", cache_control=_PUBLIC_CACHE_HEADER)


@resources_bp.route("", methods=["POST"])
def create_resource():
    """POST /api/v1/resources"""
    body = request.get_json() or {}
    if not body.get("id") or not body.get("title"):
        raise NotFoundError(message="Resource 'id' and 'title' are required")
    bdata = resource_repo.find_resource_by_slug_or_id(body["id"])
    created = resource_repo.upsert_resource(body)
    cache_invalidate_prefix("resources:")
    record_audit_log(
        entity_type="resource",
        entity_id=created["id"],
        action="UPDATE" if bdata else "CREATE",
        bdata=bdata,
        adata=created,
        summary=f"{'Updated' if bdata else 'Created'} resource '{created.get('title', created['id'])}'",
    )
    return success_response(data=created, message="Resource created successfully")


@resources_bp.route("/<identifier>", methods=["PUT"])
def update_resource(identifier: str):
    """PUT /api/v1/resources/<identifier>"""
    body = request.get_json() or {}
    bdata = resource_repo.find_resource_by_slug_or_id(identifier)
    body["id"] = identifier
    updated = resource_repo.upsert_resource(body)
    cache_invalidate_prefix("resources:")
    record_audit_log(
        entity_type="resource",
        entity_id=identifier,
        action="UPDATE" if bdata else "CREATE",
        bdata=bdata,
        adata=updated,
        summary=f"{'Updated' if bdata else 'Created'} resource '{updated.get('title', identifier)}'",
    )
    return success_response(data=updated, message="Resource updated successfully")


@resources_bp.route("/<identifier>", methods=["DELETE"])
def delete_resource(identifier: str):
    """DELETE /api/v1/resources/<identifier>"""
    bdata = resource_repo.find_resource_by_slug_or_id(identifier)
    deleted = resource_repo.delete_resource(identifier)
    if not deleted:
        raise NotFoundError(message=f"Resource '{identifier}' not found")
    cache_invalidate_prefix("resources:")
    record_audit_log(
        entity_type="resource",
        entity_id=identifier,
        action="DELETE",
        bdata=bdata,
        adata=None,
        summary=f"Deleted resource '{(bdata or {}).get('title', identifier)}'",
    )
    return success_response(data={"id": identifier}, message="Resource deleted successfully")


@resources_bp.route("/testimonials", methods=["POST"])
def create_testimonial():
    """POST /api/v1/resources/testimonials"""
    body = request.get_json() or {}
    if not body.get("id") or not body.get("quote"):
        raise NotFoundError(message="Testimonial 'id' and 'quote' are required")
    bdata = resource_repo.find_testimonial_by_id(body["id"])
    created = resource_repo.upsert_testimonial(body)
    cache_invalidate_prefix("resources:")
    record_audit_log(
        entity_type="testimonial",
        entity_id=created["id"],
        action="UPDATE" if bdata else "CREATE",
        bdata=bdata,
        adata=created,
        summary=f"{'Updated' if bdata else 'Created'} testimonial by '{created.get('author', created['id'])}'",
    )
    return success_response(data=created, message="Testimonial created successfully")


@resources_bp.route("/testimonials/<identifier>", methods=["PUT"])
def update_testimonial(identifier: str):
    """PUT /api/v1/resources/testimonials/<identifier>"""
    body = request.get_json() or {}
    bdata = resource_repo.find_testimonial_by_id(identifier)
    body["id"] = identifier
    updated = resource_repo.upsert_testimonial(body)
    cache_invalidate_prefix("resources:")
    record_audit_log(
        entity_type="testimonial",
        entity_id=identifier,
        action="UPDATE" if bdata else "CREATE",
        bdata=bdata,
        adata=updated,
        summary=f"{'Updated' if bdata else 'Created'} testimonial by '{updated.get('author', identifier)}'",
    )
    return success_response(data=updated, message="Testimonial updated successfully")


@resources_bp.route("/testimonials/<identifier>", methods=["DELETE"])
def delete_testimonial(identifier: str):
    """DELETE /api/v1/resources/testimonials/<identifier>"""
    bdata = resource_repo.find_testimonial_by_id(identifier)
    deleted = resource_repo.delete_testimonial(identifier)
    if not deleted:
        raise NotFoundError(message=f"Testimonial '{identifier}' not found")
    cache_invalidate_prefix("resources:")
    record_audit_log(
        entity_type="testimonial",
        entity_id=identifier,
        action="DELETE",
        bdata=bdata,
        adata=None,
        summary=f"Deleted testimonial '{(bdata or {}).get('author', identifier)}'",
    )
    return success_response(data={"id": identifier}, message="Testimonial deleted successfully")

