import base64
import pickle
import yaml
from lxml import etree


# RG-APP-014: XML External Entity (XXE) — external entity resolution explicitly enabled (CWE-611)
def parse_customer_xml(raw_xml: bytes):
    parser = etree.XMLParser(resolve_entities=True, no_network=False)
    root = etree.fromstring(raw_xml, parser=parser)
    return root.tag


# RG-APP-015: Insecure Deserialization via pickle.loads on untrusted payload (CWE-502)
def restore_session_blob(encoded_blob: str):
    raw_bytes = base64.b64decode(encoded_blob)
    return pickle.loads(raw_bytes)


# RG-APP-016: Insecure YAML Deserialization using yaml.load without SafeLoader (CWE-502)
def load_pipeline_config(yaml_text: str):
    return yaml.load(yaml_text, Loader=yaml.Loader)
